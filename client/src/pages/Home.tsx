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
  "Enterprise experience",
  "Comcast",
  "CVS Health / Aetna",
  "Pitney Bowes",
] as const;

const DECISIONS = [
  {
    name: "CVS Health / Aetna",
    label: "Enterprise · Healthcare",
    body: "Task completion moved from below 50% to over 90% in selected restructured workflows during the Aetna merger. Pattern decisions were made once, centrally, instead of being re-argued by every team.",
    href: "/case-study/cvs-aetna",
  },
  {
    name: "Foundpath",
    label: "Founder work · Coaching tech",
    body: "Built a guided interview product, then used a free beta to choose coaches as the lead buyer instead of individuals. The documented tradeoff: shorter time to a paying segment, narrower first release.",
    href: "/case-study/foundpath",
  },
  {
    name: "Kinlet",
    label: "Founder work · AI-native SaaS",
    body: "Shipped a matching and messaging MVP solo, then cut scope that looked impressive in demos but did not survive real caregiver workflows. Founder work; not an external client engagement.",
    href: "/case-study/kinlet",
  },
] as const;

const SITUATIONS = [
  {
    title: "We need to choose between competing priorities.",
    href: "/consulting#product-investment-review",
  },
  {
    title: "We need to test an AI workflow.",
    href: "/consulting#ai-product-validation",
  },
  {
    title: "We need senior product guidance every week.",
    href: "/consulting#fractional-product-strategist",
  },
] as const;

const METHOD_STAGES = [
  {
    name: "Validate",
    body: "I test the assumption that matters most with customers before you fund a build. You leave with a recommendation on what to build, change, or stop.",
  },
  {
    name: "Build",
    body: "I help define the first release so the team ships the smallest version that answers the bet. Your engineers own production implementation.",
  },
  {
    name: "Scale",
    body: "I help teams deliver consistently once the direction holds. Design systems sit here as a capability: shared patterns so the next bet starts from what already works.",
  },
] as const;

const SELECTED_WRITING = [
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
  {
    title: "Asking Better Strategic Questions About AI in Product Design",
    excerpt:
      "A lot of noise, most of it fear-driven, and most of the questions being asked are the wrong ones. Start with investment decisions and evidence.",
    href: "/articles/strategic-questions-ai-product-design",
    image: "/images/articles/strategic-questions-ai-hero-1456w.webp",
    imageSrcSet:
      "/images/articles/strategic-questions-ai-hero-1456w.webp 1456w, /images/articles/strategic-questions-ai-hero.webp 2880w",
  },
] as const;

export default function Home() {
  return (
    <SiteLayout currentPage="home">
      <PageSeo
        title="B2B Product Strategy | Decide What to Build Next | Ryan Winzenburg"
        description="I help product leaders decide where to invest, test ideas with customers, and choose what to cut. AI Product Validation, Product Investment Review, and Fractional Product Strategy."
        path="/"
        ogImage="/images/home-hero-routes-temp.webp"
        ogType="website"
      />

      <Helmet>
        <link
          rel="preload"
          as="image"
          href="/images/home-hero-routes-temp-1456w.webp"
          imageSrcSet="/images/home-hero-routes-temp-1456w.webp 1456w, /images/home-hero-routes-temp.webp 2880w"
          imageSizes="(min-width: 1024px) max(48vw, calc(100vw - 42rem)), 100vw"
          fetchPriority="high"
        />
      </Helmet>

      <PageHero
        className="studio-home-hero"
        variant="bleed"
        priority
        titleId="home-hero-title"
        eyebrow="B2B Product Strategy"
        media={{
          src: "/images/home-hero-routes-temp.webp",
          focus: "50% 45%",
          alt: "",
        }}
        title={
          <>
            Decide what to build <em className="studio-mark">next.</em>
          </>
        }
        lede="I help product leaders decide where to invest, test ideas with customers, and choose what to cut."
        actions={
          <>
            <Button
              size="lg"
              className="border-band bg-band text-navy hover:bg-white hover:text-navy"
              asChild
            >
              <a
                href={CALENDLY_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackCalendlyClick("Book a strategy call")}
              >
                Book a strategy call
              </a>
            </Button>
            <Link
              href="/work"
              className="inline-flex items-center text-sm font-medium text-band underline decoration-band/50 underline-offset-4 transition-colors hover:text-white hover:decoration-white"
            >
              See my work
            </Link>
          </>
        }
      />

      {/* Credential strip */}
      <div className="border-b border-ink/10 bg-paper">
        <div className="container py-4">
          <ul className="flex flex-wrap items-center gap-x-0 gap-y-2 text-sm text-ink-muted">
            {CREDENTIALS.map((item, index) => (
              <li key={item} className="flex items-center">
                {index > 0 ? (
                  <span aria-hidden="true" className="mx-3 h-3 w-px bg-ink/20" />
                ) : null}
                <span className={index === 0 ? "font-medium text-ink" : undefined}>
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Featured AI Product Validation */}
      <Section tone="muted" labelledBy="home-validation-heading">
        <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <Eyebrow className="mb-4">AI Product Validation</Eyebrow>
            <SectionTitle id="home-validation-heading">
              Which AI projects are worth funding?
            </SectionTitle>
            <p className="mt-6 text-lg leading-relaxed text-ink-muted">
              Before you commit a team to the build, I&apos;ll prototype one
              workflow and test it with customers. In four weeks, you&apos;ll have
              a recommendation on what to build, change, or stop.
            </p>
            <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink">
              4 weeks · From $16,000 · Fixed fee
            </p>
            <Link
              href="/consulting#ai-product-validation"
              className="group mt-8 inline-flex items-center gap-2 text-sm font-medium text-primary transition-colors hover:text-primary/80"
            >
              Explore AI Product Validation
              <ArrowRight
                className="h-4 w-4 transition-transform motion-safe:group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
          <SampleDecisionBrief variant="compact" />
        </div>
      </Section>

      {/* Selected decisions and outcomes */}
      <Section labelledBy="decisions-heading">
        <SectionHeading
          id="decisions-heading"
          eyebrow="Selected decisions and outcomes"
          title="Outcomes before methods"
          lede="Enterprise results first, then founder work clearly labeled as my own products."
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
        <div className="grid gap-4 md:grid-cols-3">
          {DECISIONS.map((item, index) => (
            <Reveal key={item.name} delay={index * 60} className="h-full">
              <Link
                href={item.href}
                className="studio-lift flex h-full flex-col rounded-sm border border-ink/15 bg-studio-card p-7 text-ink transition-colors hover:border-ink/30 md:p-8"
              >
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-verm-text">
                  {item.label}
                </p>
                <h3 className="mt-3 text-xl font-medium leading-snug">{item.name}</h3>
                <p className="mt-4 flex-1 leading-relaxed text-ink-muted">
                  {item.body}
                </p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-primary">
                  Read the case
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* When to bring me in */}
      <Section tone="navy" labelledBy="situations-heading">
        <SectionHeading
          id="situations-heading"
          eyebrow="When to bring me in"
          title="Three situations I hear most often"
          lede="Each one maps to a specific offer on the consulting page."
        />
        <ul className="grid gap-4 md:grid-cols-3">
          {SITUATIONS.map((situation) => (
            <li key={situation.title}>
              <Link
                href={situation.href}
                className="studio-lift flex h-full flex-col justify-between rounded-sm bg-studio-card p-7 text-ink md:p-8"
              >
                <p className="text-lg font-medium leading-snug">{situation.title}</p>
                <span className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-primary">
                  See the offer
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <OverviewVideoBand
        variant="compact"
        labelledBy="home-overview-heading"
      />

      {/* Validate, Build, Scale */}
      <Section labelledBy="method-heading">
        <SectionHeading
          id="method-heading"
          eyebrow="How the work moves"
          title="Validate, Build, Scale"
          lede="I test assumptions, define the first release, and help teams deliver consistently. Design systems sit under Scale as a capability, not a separate package."
        />
        <ol className="grid gap-4 md:grid-cols-3">
          {METHOD_STAGES.map((stage, index) => (
            <li
              key={stage.name}
              className="rounded-sm border border-ink/15 bg-studio-card p-7 text-ink md:p-8"
            >
              <p className="font-display text-sm tracking-[0.18em] text-verm-text">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-3 text-xl font-medium leading-snug">{stage.name}</h3>
              <p className="mt-4 leading-relaxed text-ink-muted">{stage.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* Founder and advisor */}
      <Section tone="slate" labelledBy="founder-heading">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,260px)_minmax(0,1fr)] lg:gap-14">
          <img
            src="/images/ryan-winzenburg-headshot.webp"
            alt="Portrait of Ryan Winzenburg"
            width={368}
            height={460}
            className="mx-auto w-full max-w-[260px] rounded-sm object-cover"
            loading="lazy"
            decoding="async"
          />
          <div>
            <Eyebrow className="mb-4">Founder and advisor</Eyebrow>
            <SectionTitle id="founder-heading">
              Inside the enterprise, and on the line for the bet.
            </SectionTitle>
            <p className="mt-6 text-lg leading-relaxed text-ink-muted">
              I&apos;ve worked inside large enterprises and built products of my
              own. I know what it takes to align a team around a decision and
              what it feels like to fund that decision yourself.
            </p>
            <Link
              href="/about"
              className="group mt-8 inline-flex items-center gap-2 text-sm font-medium text-primary transition-colors hover:text-primary/80"
            >
              More about me
              <ArrowRight
                className="h-4 w-4 transition-transform motion-safe:group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </Section>

      {/* Selected writing */}
      <Section labelledBy="writing-heading">
        <SectionHeading
          id="writing-heading"
          eyebrow="Selected writing"
          title="Investment decisions, evidence, and tradeoffs"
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

      {/* Final invitation */}
      <Section tone="navy" labelledBy="home-cta-heading">
        <div className="mx-auto max-w-3xl text-center">
          <SectionTitle id="home-cta-heading">
            What decision is holding up your roadmap?
          </SectionTitle>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-band-muted">
            Bring the options you&apos;re weighing. We&apos;ll identify the
            biggest unknown and what to test first.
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
                onClick={() => trackCalendlyClick("Book a strategy call")}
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
