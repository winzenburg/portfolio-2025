import { Helmet } from "react-helmet-async";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import PageSeo from "@/components/PageSeo";
import PageHero from "@/components/PageHero";
import OverviewVideoBand from "@/components/OverviewVideoBand";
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
import { cn } from "@/lib/utils";

const formHref = contactHref({ intent: "consulting" });

const CREDENTIALS = [
  "Comcast",
  "CVS Health / Aetna",
  "Pitney Bowes",
] as const;

const START_WAYS = [
  {
    result: "Know which three changes will pay back next quarter",
    name: "Product Investment Review",
    meta: "$7,500 fixed, 5 business days",
    stage: "Decide (Review)",
    href: "/consulting#product-investment-review",
  },
  {
    result: "Prove one change in four weeks before you fund the build",
    name: "Product Validation",
    meta: "From $24,000, 4 weeks",
    stage: "Prove (Validation)",
    href: "/consulting#product-validation",
  },
  {
    result: "Keep the AI workflows and product bets pointed at your targets every week",
    name: "Embedded Product and AI Lead",
    meta: "Monthly, priced in your proposal",
    stage: "Run (Embedded Product and AI Lead)",
    href: "/consulting#embedded-product-and-ai-lead",
  },
] as const;

type ResultCard = {
  company: string;
  headline: string;
  label: string;
  body: string;
  href?: string;
};

const RESULTS: ResultCard[] = [
  {
    company: "CVS Health / Aetna",
    headline:
      "Task completion rose from below 50% to over 90% in selected restructured workflows.",
    label: "Enterprise · Healthcare",
    body: "Enterprise UX across CVS and Aetna digital domains during the merger.",
    href: "/case-study/cvs-aetna",
  },
  {
    company: "Pitney Bowes",
    headline:
      "A design system rolled out across 300+ products cut development time by roughly 50%.",
    label: "Enterprise · Design systems",
    body: "Led the design system rollout so teams stopped rebuilding the same screens.",
    href: "/case-study/pitney-bowes",
  },
  {
    company: "Foundpath",
    headline: "A free beta picked the first buyer: coaches.",
    label: "Founder Work · Coaching tech",
    body: "Founder work. The product now leads with coaches.",
    href: "/case-study/foundpath",
  },
  {
    company: "Kinlet",
    headline:
      "Removed features that looked strong in demos and failed in real caregiver use.",
    label: "Founder Work · AI-native SaaS",
    body: "Founder work. Scope that failed real caregiver workflows came out.",
    href: "/case-study/kinlet",
  },
];

const SITUATIONS = [
  {
    title:
      "We have more priorities than budget, and need the ones most likely to pay back.",
    href: "/consulting#product-investment-review",
  },
  {
    title:
      "We have a new feature, workflow or AI idea to help customers or cut cost, and need proof it works before we build.",
    href: "/consulting#product-validation",
  },
  {
    title:
      "We need senior product leadership working on our growth and cost targets every week.",
    href: "/consulting#embedded-product-and-ai-lead",
  },
  {
    title:
      "We have AI pilots running and nobody owns whether they pay back.",
    href: "/consulting#embedded-product-and-ai-lead",
  },
] as const;

type BuildingInPublicCard = {
  name: string;
  label: string;
  body: string;
  href: string;
  /** Short approved stat. Never invent one. */
  stat?: string;
  /** Required wording that sits on the card, such as Winzinvest's disclaimer. */
  note?: string;
};

/** Ryan's own products, shown as proof he builds what he recommends. Order: Foundpath, Winzinvest, Kinlet. */
const BUILDING_IN_PUBLIC: BuildingInPublicCard[] = [
  {
    name: "Foundpath",
    label: "Coaching tech",
    body: "Foundpath went from idea to launch in three months. The usual path is a year.",
    href: "/case-study/foundpath",
    stat: "3 months to launch",
  },
  {
    name: "Winzinvest",
    label: "Trade execution software",
    body: "Winzinvest went live in about two months. It does the work of a quant and a trade desk, and scales without hiring.",
    href: "/case-study/winzinvest",
    stat: "2 months to live trading",
    note: "Winzinvest is software, not an investment adviser.",
  },
  {
    name: "Kinlet",
    label: "Caregiver support",
    body: "Kinlet helps dementia caregivers support each other. I cut the features that looked strong in demos and failed in real caregiver use.",
    href: "/case-study/kinlet",
  },
];

const SELECTED_WRITING = [
  {
    title: "The Product Got Cheap. The Customer Didn't.",
    excerpt:
      "Building got cheap. The customer didn't. Those costs are cheapest to lower before the real build.",
    href: "/articles/the-product-got-cheap-the-customer-didnt",
    image: "/images/articles/the-product-got-cheap-the-customer-didnt-hero-1456w.webp",
    imageSrcSet:
      "/images/articles/the-product-got-cheap-the-customer-didnt-hero-1456w.webp 1456w, /images/articles/the-product-got-cheap-the-customer-didnt-hero.webp 2880w",
  },
  {
    title: "Map the Work Before You Automate It",
    excerpt:
      "AI projects stall when teams automate a process nobody has mapped. Find the real workflow, sort every step, and design the moments where a person decides.",
    href: "/articles/map-the-work-before-you-automate-it",
    image: "/images/articles/map-the-work-before-you-automate-it-hero-1456w.webp",
    imageSrcSet:
      "/images/articles/map-the-work-before-you-automate-it-hero-1456w.webp 1456w, /images/articles/map-the-work-before-you-automate-it-hero.webp 2880w",
  },
  {
    title: "The Agent Layer Is Becoming the Business Layer",
    excerpt:
      "The companies that win with AI will say exactly what each agent is for, what it can touch, and when a person takes the wheel.",
    href: "/articles/the-agent-layer-is-becoming-the-business-layer",
    image:
      "/images/articles/the-agent-layer-is-becoming-the-business-layer-hero-1456w.webp",
    imageSrcSet:
      "/images/articles/the-agent-layer-is-becoming-the-business-layer-hero-1456w.webp 1456w, /images/articles/the-agent-layer-is-becoming-the-business-layer-hero.webp 2880w",
  },
] as const;

export default function Home() {
  return (
    <SiteLayout currentPage="home">
      <PageSeo
        title="Fewer features, more revenue and lower costs | Product Validation and Embedded Product and AI Lead | Ryan Winzenburg"
        description="Fewer features. More revenue and lower costs. I work with enterprise B2B product leaders on the changes that win and keep customers or take waste out of how the business runs. Product Investment Review, Product Validation, and Embedded Product and AI Lead."
        path="/"
        ogImage="/images/home-hero-map.webp"
        ogType="website"
      />

      <Helmet>
        <link
          rel="preload"
          as="image"
          href="/images/home-hero-map.webp"
          fetchPriority="high"
        />
      </Helmet>

      {/* 1. Hero */}
      <PageHero
        className="studio-home-hero"
        variant="bleed"
        priority
        showEyebrowRule={false}
        titleId="home-hero-title"
        eyebrow="Product and AI strategy for enterprise B2B"
        titleClassName="font-display font-bold tracking-[-0.03em] text-[#F6F3EC] text-[clamp(2.6rem,4.6vw,4.5rem)] sm:text-[clamp(2.6rem,4.6vw,4.5rem)] lg:text-[clamp(2.6rem,4.6vw,4.5rem)]"
        ledeClassName="max-w-[22rem] text-base leading-snug text-[#F6F3EC]/90 md:max-w-md md:text-lg"
        media={{
          src: "/images/home-hero-map.webp",
          focus: "50% 50%",
          alt: "",
        }}
        title={
          <>
            Fewer features. More revenue
            <br />
            and lower <em className="italic">costs.</em>
          </>
        }
        lede="I work with enterprise B2B product leaders on the changes that win and keep customers or take waste out of how the business runs. One senior person. Fixed fees for projects, flat monthly for ongoing work."
        actions={
          <>
            <Button
              size="lg"
              className="border-[#F6F3EC] bg-[#F6F3EC] text-navy hover:bg-white hover:text-navy"
              asChild
            >
              <a
                href={CALENDLY_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackCalendlyClick("Bring me your target", {
                    placement: "home-hero",
                  })
                }
              >
                Bring me your target ↗
              </a>
            </Button>
            <a
              href="#results-heading"
              className="inline-flex items-center text-sm font-medium text-[#F6F3EC] underline decoration-[#F6F3EC]/50 underline-offset-4 transition-colors hover:text-white hover:decoration-white"
            >
              See results
            </a>
          </>
        }
      />

      {/* 2. Enterprise credentials */}
      <div className="overflow-x-hidden border-b border-ink/10 bg-paper">
        <div className="container py-5">
          <p className="mb-3 text-center text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
            Where I&apos;ve led product work
          </p>
          <ul className="flex flex-wrap items-center justify-between gap-x-0 gap-y-3 font-display text-base font-bold leading-tight text-ink sm:text-lg md:justify-evenly md:text-xl">
            {CREDENTIALS.map((item, index) => (
              <li key={item} className="flex min-w-0 items-center">
                {index > 0 ? (
                  <span
                    aria-hidden="true"
                    className="mx-3 hidden h-5 w-px shrink-0 bg-ink/25 sm:mx-4 sm:block md:mx-5"
                  />
                ) : null}
                <span className="whitespace-nowrap">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* 3. Three ways to start */}
      <Section labelledBy="start-ways-heading">
        <SectionHeading
          id="start-ways-heading"
          eyebrow="How to engage"
          title="Three ways to start"
        />
        <p className="mb-8 max-w-3xl text-lg leading-relaxed text-ink-muted">
          Most clients start with a Review, prove one change in four weeks, then
          keep me on monthly to run it.
        </p>
        <ul className="grid gap-4 md:grid-cols-3">
          {START_WAYS.map((offer) => (
            <li key={offer.name}>
              <Link
                href={offer.href}
                className="studio-lift flex h-full flex-col justify-between rounded-sm border border-ink/15 bg-studio-card p-7 text-ink transition-colors hover:border-ink/30 md:p-8"
              >
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
                    {offer.stage}
                  </p>
                  <h3 className="mt-3 text-xl font-medium leading-snug">
                    {offer.result}
                  </h3>
                  <p className="mt-4 text-base font-medium text-ink">
                    {offer.name}
                  </p>
                  <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink">
                    {offer.meta}
                  </p>
                </div>
                <span className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-primary">
                  See the offer
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      {/* 4. Product Validation & Sample Decision Brief */}
      <Section tone="muted" labelledBy="home-validation-heading">
        <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <Eyebrow className="mb-4">Prove (Validation)</Eyebrow>
            <SectionTitle id="home-validation-heading">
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
              4 weeks · From $24,000 · Fixed fee set in your proposal
            </p>
            <Link
              href="/consulting#product-validation"
              className="group mt-8 inline-flex items-center gap-2 text-sm font-medium text-primary transition-colors hover:text-primary/80"
            >
              Explore Product Validation
              <ArrowRight
                className="h-4 w-4 transition-transform motion-safe:group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
          <SampleDecisionBrief variant="compact" />
        </div>
      </Section>

      {/* 5. Results from past work */}
      <Section labelledBy="results-heading">
        <SectionHeading
          id="results-heading"
          eyebrow="Selected outcomes"
          title="Results from past work"
          trailing={
            <Link
              href="/work"
              className="group inline-flex items-center gap-2 text-sm font-medium text-primary transition-colors hover:text-primary/80"
            >
              See all work
              <ArrowRight
                className="h-4 w-4 transition-transform motion-safe:group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          }
        />
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {RESULTS.map((item, index) => {
            const cardInner = (
              <>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-verm-text">
                  {item.label}
                </p>
                <p className="mt-3 text-sm font-medium text-ink-muted">
                  {item.company}
                </p>
                <h3 className="mt-2 text-xl font-medium leading-snug">
                  {item.headline}
                </h3>
                <p className="mt-4 flex-1 leading-relaxed text-ink-muted">
                  {item.body}
                </p>
                {item.href ? (
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-primary">
                    Read the case
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                ) : null}
              </>
            );

            return (
              <Reveal key={item.company} delay={index * 60} className="h-full">
                {item.href ? (
                  <Link
                    href={item.href}
                    className="studio-lift flex h-full flex-col rounded-sm border border-ink/15 bg-studio-card p-7 text-ink transition-colors hover:border-ink/30 md:p-8"
                  >
                    {cardInner}
                  </Link>
                ) : (
                  <article className="flex h-full flex-col rounded-sm border border-ink/15 bg-studio-card p-7 text-ink md:p-8">
                    {cardInner}
                  </article>
                )}
              </Reveal>
            );
          })}
        </div>
      </Section>

      {/* 6. Building in public */}
      <Section tone="muted" labelledBy="building-in-public-heading">
        <SectionHeading
          id="building-in-public-heading"
          eyebrow="Proof"
          title="Building in public"
          lede="Products I build and run myself. They're how I test what I recommend."
        />
        <ul className="grid gap-4 md:grid-cols-3">
          {BUILDING_IN_PUBLIC.map((item) => (
            <li key={item.name}>
              <Link
                href={item.href}
                className="studio-lift flex h-full flex-col justify-between rounded-sm border border-ink/15 bg-studio-card p-7 text-ink transition-colors hover:border-ink/30 md:p-8"
              >
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-verm-text">
                    {item.label}
                  </p>
                  <h3 className="mt-3 text-xl font-medium leading-snug">
                    {item.name}
                  </h3>
                  {item.stat ? (
                    <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink">
                      {item.stat}
                    </p>
                  ) : null}
                  <p className="mt-4 text-pretty leading-relaxed text-ink-muted">
                    {item.body}
                  </p>
                  {item.note ? (
                    <p className="mt-4 text-pretty text-sm leading-relaxed text-ink-muted">
                      {item.note}
                    </p>
                  ) : null}
                </div>
                <span className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-primary">
                  Read the case
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      {/* 7. Enterprise experience, and a founder's view */}
      <Section tone="slate" labelledBy="founder-heading">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,260px)_minmax(0,1fr)] lg:gap-14">
          <img
            src="/images/ryan-winzenburg-headshot.webp"
            alt="Ryan Winzenburg"
            width={997}
            height={1246}
            className="mx-auto aspect-[4/5] w-full max-w-[260px] rounded-sm object-cover object-top"
            loading="lazy"
            decoding="async"
          />
          <div>
            <Eyebrow className="mb-4">Product and AI Partner</Eyebrow>
            <SectionTitle id="founder-heading">
              Enterprise experience, and a founder&apos;s view of the return.
            </SectionTitle>
            <p className="mt-6 text-lg leading-relaxed text-ink-muted">
              I&apos;ve worked inside large enterprises and built products of my
              own. Having funded a bet myself, I ask what each one has to return.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link
                href="/about"
                className="group inline-flex items-center gap-2 text-sm font-medium text-primary transition-colors hover:text-primary/80"
              >
                More about me
                <ArrowRight
                  className="h-4 w-4 transition-transform motion-safe:group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
              <Link
                href="/how-it-works"
                className="text-sm font-medium text-ink-muted underline decoration-ink/25 underline-offset-4 transition-colors hover:text-ink hover:decoration-ink/50"
              >
                How Decide, Prove, and Run fit together
              </Link>
            </div>
          </div>
        </div>
      </Section>

      {/* 8. Situations */}
      <Section tone="navy" labelledBy="situations-heading">
        <SectionHeading
          id="situations-heading"
          eyebrow="When to bring me in"
          title="Four situations I hear most often"
        />
        <ul className="grid gap-4 sm:grid-cols-2">
          {SITUATIONS.map((situation) => (
            <li key={situation.title}>
              <Link
                href={situation.href}
                className="studio-lift flex h-full flex-col justify-between rounded-sm bg-studio-card p-7 text-ink md:p-8"
              >
                <p className="text-lg font-medium leading-snug">
                  {situation.title}
                </p>
                <span className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-primary">
                  See the offer
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      {/* 9. Overview video */}
      <OverviewVideoBand
        variant="compact"
        labelledBy="home-overview-heading"
      />

      {/* 10. Selected writing */}
      <Section labelledBy="writing-heading">
        <SectionHeading
          id="writing-heading"
          eyebrow="Selected writing"
          title="Where product work pays back"
          trailing={
            <Link
              href="/articles"
              className="group inline-flex items-center gap-2 text-sm font-medium text-primary transition-colors hover:text-primary/80"
            >
              All writing
              <ArrowRight
                className="h-4 w-4 transition-transform motion-safe:group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          }
        />
        <ul className="grid gap-6 md:grid-cols-3">
          {SELECTED_WRITING.map((article) => (
            <li key={article.href}>
              <Link
                href={article.href}
                className="group flex h-full flex-col overflow-hidden rounded-sm border border-ink/15 bg-studio-card transition-colors hover:border-ink/30"
              >
                <div className="aspect-[16/10] overflow-hidden bg-paper">
                  <img
                    src={article.image}
                    srcSet={article.imageSrcSet}
                    sizes="(min-width: 768px) 33vw, 100vw"
                    alt=""
                    className="h-full w-full object-cover transition-transform duration-300 motion-safe:group-hover:scale-[1.02]"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-lg font-medium leading-snug text-ink group-hover:text-primary">
                    {article.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-muted">
                    {article.excerpt}
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      {/* 11. Final booking invitation */}
      <Section tone="navy" labelledBy="home-cta-heading">
        <div className="mx-auto max-w-3xl text-center">
          <SectionTitle id="home-cta-heading">
            What does your product need to deliver this year?
          </SectionTitle>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-band-muted">
            Bring the growth or cost target you are working toward. We&apos;ll
            look at what is in the way and where to start.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6">
            <Button
              size="lg"
              className="border-band bg-band text-navy hover:bg-white hover:text-navy"
              asChild
            >
              <a
                href={CALENDLY_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackCalendlyClick("Book a strategy call", {
                    placement: "home-final-cta",
                  })
                }
              >
                Book a strategy call
              </a>
            </Button>
            <Link
              href={formHref}
              className={cn(
                "text-sm font-medium text-band underline decoration-band/40 underline-offset-4",
                "transition-colors hover:text-white hover:decoration-white",
              )}
            >
              Or write via contact
            </Link>
          </div>
        </div>
      </Section>
    </SiteLayout>
  );
}
