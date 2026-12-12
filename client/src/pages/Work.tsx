import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "wouter";
import HeroImage from "@/components/HeroImage";
import { Button } from "@/components/ui/button";
import FactRow, { type Fact } from "@/components/FactRow";
import PageHero from "@/components/PageHero";
import PageSeo from "@/components/PageSeo";
import Reveal from "@/components/Reveal";
import { Section, SectionHeading, SectionTitle } from "@/components/Section";
import SiteLayout from "@/components/SiteLayout";
import { trackCaseStudyClick, trackExternalLink } from "@/lib/analytics";
import { CALENDLY_URL, trackCalendlyClick } from "@/lib/calendly";
import { contactHref } from "@/lib/contact-intent";

const formHref = contactHref({ intent: "consulting" });

interface ProjectMetric {
  value: string;
  label: string;
}

interface ProjectHighlight {
  title: string;
  detail: string;
}

interface Project {
  /** Case study route on this site. */
  slug: string;
  kicker: string;
  title: string;
  image: string;
  imageAlt: string;
  role: string;
  /** Label above the metric grid. Omitted where the source card had none. */
  metricsLabel?: string;
  metrics: ProjectMetric[];
  highlightsLabel: string;
  highlights: ProjectHighlight[];
  liveUrl?: string;
  /** Slug passed to trackCaseStudyClick and trackExternalLink. */
  analyticsKey: string;
}

/** Earlier work carries a shorter recipe: summary plus a few leadership points. */
interface EarlierProject {
  /** Case study route when one exists. Omit for named engagements without a page. */
  slug?: string;
  kicker: string;
  title: string;
  image: string;
  imageAlt: string;
  summary: string;
  pointsLabel: string;
  points: string[];
  analyticsKey: string;
}

/**
 * Client decisions lead. CVS/Aetna first, then Scale work (Comcast / Kinetic UI),
 * then clearly labeled founder products. Pitney Bowes stays a plain credential card.
 */
const clientProjects: Project[] = [
  {
    slug: "/case-study/cvs-aetna",
    kicker: "FORTUNE 10 HEALTHCARE · 2018-2020",
    title: "CVS Health / Aetna",
    image: "/project-cvs-aetna-hero.webp",
    imageAlt: "A patient receiving care, the setting for the CVS Health and Aetna work",
    role: "Led UX across a 20+ person design org during the Aetna merger. Task completion moved from below 50% to over 90% in selected restructured workflows. Worked inside HIPAA requirements and got stakeholders to agree on shared design standards.",
    metricsLabel: "SELECTED OUTCOMES",
    metrics: [
      { value: "Below 50% → 90%+", label: "In selected restructured workflows" },
      { value: "20+", label: "People in the design org" },
      { value: "Merger", label: "CVS Health / Aetna digital domains" },
    ],
    highlightsLabel: "WHAT CHANGED",
    highlights: [
      {
        title: "Scoped workflow gains",
        detail:
          "Task completion moved from below 50% to over 90% in selected restructured workflows",
      },
      {
        title: "Central pattern decisions",
        detail: "Made once instead of re-argued by every team",
      },
      {
        title: "Regulated delivery",
        detail: "HIPAA constraints held through the merger",
      },
      {
        title: "Shared standards",
        detail: "Stakeholder agreement across digital product domains",
      },
    ],
    analyticsKey: "cvs-aetna",
  },
  {
    slug: "/case-study/comcast-design-system",
    kicker: "SCALE · FORTUNE 50 TELECOM · 2024",
    title: "Comcast Business Design System",
    image: "/project-comcast-design-system.webp",
    imageAlt: "Comcast Business Storybook Enterprise User Management table",
    role: "Used AI tools to help build out the design system, designed Voice components, and was part of the review team for other products. Also rapidly prototyped the AI virtual assistant for Comcast Business. Contributed inside the existing organization; did not own the design system. Kinetic UI is separate Scale work.",
    metricsLabel: "SCOPE",
    metrics: [
      { value: "Voice", label: "Components designed for Voice products" },
      { value: "AI prototype", label: "Virtual assistant for Comcast Business" },
      { value: "Review", label: "Part of the review team for other products" },
    ],
    highlightsLabel: "WHAT I CONTRIBUTED",
    highlights: [
      {
        title: "AI-assisted system work",
        detail: "Used AI tools to help build out the design system",
      },
      { title: "Voice components", detail: "Designed selected Voice product components" },
      { title: "Review team", detail: "Reviewed patterns for other product teams" },
      {
        title: "AI virtual assistant",
        detail: "Rapid prototyping for Comcast Business",
      },
    ],
    analyticsKey: "comcast-design-system",
  },
  {
    slug: "/case-study/saas-design-system",
    kicker: "SCALE · SERIES C SAAS · 2024",
    title: "Kinetic UI Design System",
    image: "/saas-ds-welcome.webp",
    imageAlt: "Kinetic UI Design System",
    role: "Led the design system from strategy through execution. Built AI-augmented workflows so a 2-person team could deliver 48 components, tokens, and Storybook docs. Trained the internal team on the new process. Separate from Comcast design system work.",
    metricsLabel: "LEADERSHIP IMPACT",
    metrics: [
      { value: "2 people", label: "Team that built the system" },
      { value: "48", label: "Components, tokens, Storybook docs" },
      { value: "Training", label: "Internal team onboarded to the workflow" },
    ],
    highlightsLabel: "WHAT I BUILT",
    highlights: [
      {
        title: "AI Workflow System",
        detail: "Cursor + Claude + MCP for design-to-code",
      },
      {
        title: "Team Training Program",
        detail: "Onboarded 5 designers to new workflows",
      },
      {
        title: "Design System Infrastructure",
        detail: "48 components, tokens, Storybook docs",
      },
      {
        title: "Process Documentation",
        detail: "Runbooks for sustainable maintenance",
      },
    ],
    analyticsKey: "saas-design-system",
  },
];

/** Products I founded. Clearly labeled so they are never read as client results. */
const foundedProjects: Project[] = [
  {
    slug: "/case-study/winzinvest",
    kicker: "FOUNDER WORK · FINTECH · 2024 – PRESENT",
    title: "Winzinvest: Execution Controls for RIAs",
    image: "/images/winzinvest-hero-2026.webp",
    imageAlt: "Winzinvest execution platform for RIAs",

    role: "Founder and product lead. AI-assisted product development and GTM for a rules-based trade execution platform for RIAs and family offices. Trading and investment decisions stay rules-based; there is no AI in that path. Founder work, not an external client engagement.",
    metrics: [
      { value: "17", label: "Risk Gates / Order" },
      { value: "Live", label: "Rules-based execution product" },
    ],
    highlightsLabel: "KEY CAPABILITIES",
    highlights: [
      {
        title: "Systematic Execution",
        detail: "Automated entries, exits, stops, and options rolls via IBKR API",
      },
      {
        title: "17-Gate Risk Framework",
        detail: "Every order blocked or approved by independent risk checks",
      },
      {
        title: "Firm Command Center",
        detail: "Multi-account oversight with governance queue and audit logs",
      },
      {
        title: "Transparent Logic",
        detail: "Every blocked trade logged with the specific gate that rejected it",
      },
    ],
    liveUrl: "https://winzinvest.com",
    analyticsKey: "winzinvest",
  },
  {
    slug: "/case-study/kinlet",
    kicker: "FOUNDER WORK · AI-NATIVE SAAS · 2026",
    title: "Kinlet: AI-Native SaaS MVP",
    image: "/images/kinlet-hero-2026.webp",
    imageAlt: "Kinlet - AI-Native SaaS MVP",

    role: "Solo founder, product strategy, UX design, full-stack development, AI integration, and go-to-market. Built a SaaS MVP with matching, messaging, and admin tools. Founder work, not an external client engagement.",
    metricsLabel: "WHAT I DEMONSTRATED",
    metrics: [
      { value: "Solo", label: "Full-stack + AI integration" },
      { value: "AI-Native", label: "Matching + moderation" },
      { value: "Live", label: "Production deployed" },
    ],
    highlightsLabel: "WHAT I BUILT",
    highlights: [
      {
        title: "AI Matching Algorithm",
        detail: "Groups caregivers by situation similarity",
      },
      {
        title: "Content Moderation AI",
        detail: "AI reviews messages and flags risky ones",
      },
      {
        title: "Validation Framework",
        detail: "Complete GTM + interview scripts",
      },
      {
        title: "Production Infrastructure",
        detail: "Next.js, Supabase, Clerk, PostHog",
      },
    ],
    liveUrl: "https://kinlet.care",
    analyticsKey: "kinlet",
  },
  {
    slug: "/case-study/foundpath",
    kicker: "FOUNDER WORK · AI-NATIVE PRODUCT · 2026",
    title: "Foundpath",
    image: "/images/foundpath-hero-2026.webp",
    imageAlt: "Foundpath career discovery product",

    role: "Solo founder, product strategy, UX design, full-stack development, and AI orchestration. Designed and built a guided interview of about 45 minutes that ends in an AI-written report, then ran a free beta to choose coaches as the lead buyer. Founder work, not an external client engagement.",
    metricsLabel: "WHAT CHANGED",
    metrics: [
      { value: "~45 min", label: "Guided interview" },
      { value: "Beta", label: "Free, no marketing" },
      { value: "Coaches", label: "Lead buyer direction" },
      { value: "Live", label: "foundpath.app" },
    ],
    highlightsLabel: "KEY CAPABILITIES",
    highlights: [
      {
        title: "Guided Interview",
        detail: "Typed or talked through, ending in an AI-written report",
      },
      {
        title: "Buyer Validation",
        detail: "Free beta evidence before choosing who it was for",
      },
      {
        title: "Coach Brief",
        detail: "Private client link; coach gets a written brief",
      },
      {
        title: "Live Product",
        detail: "Site now leads with coaches, individual path secondary",
      },
    ],
    liveUrl: "https://foundpath.app",
    analyticsKey: "foundpath",
  },
];

const projects: Project[] = [...clientProjects, ...foundedProjects];

const earlierProjects: EarlierProject[] = [
  {
    kicker: "ENTERPRISE SOFTWARE · CREDENTIAL",
    title: "Pitney Bowes",
    image: "/images/work-hero.webp",
    imageAlt: "Workshop tools and product surfaces, standing in for enterprise portfolio work",
    summary:
      "Product experience work across a large enterprise software portfolio of 300+ products, where shared decisions had to hold across many product lines.",
    pointsLabel: "VERIFIED OUTCOMES",
    points: [
      "300+ products in the portfolio",
      "About 50% less development time where shared foundations replaced repeated local reinvention",
      "Enterprise portfolio, multi-product constraints",
    ],
    analyticsKey: "pitney-bowes",
  },
];

const caseStudyCount = projects.length + earlierProjects.length;

/**
 * Every fact here is already asserted by a card on this page: the counts come
 * from the arrays above, the years and sectors from the project kickers.
 */
const heroFacts: Fact[] = [
  {
    label: "Case studies",
    value: `${caseStudyCount}`,
    note: `${projects.length} current, ${earlierProjects.length} earlier career`,
  },
  { label: "Span", value: "2018 – present" },
  {
    label: "Sectors",
    value: "Telecom, healthcare, fintech",
    note: "Enterprise software, B2B SaaS",
  },
  { label: "Range", value: "Fortune 10 to recent founder work" },
];

function ProjectCard({ project }: { project: Project }) {
  const { liveUrl } = project;

  return (
    <article className="group border-t border-band/45 py-12 text-band md:py-16">
      {/* Explicit placement keeps one stacked reading order on small screens
          and, from lg up, pairs the screenshot with the numbers in the right
          rail while the narrative and build detail hold the left. */}
      <div className="grid gap-8 lg:grid-cols-12 lg:gap-x-12 lg:gap-y-10">
        <div className="aspect-video overflow-hidden rounded-sm lg:col-span-5 lg:col-start-8 lg:row-start-1">
          <HeroImage
            src={project.image}
            alt={project.imageAlt}
            sizes="(min-width: 1024px) 520px, 100vw"
            className="studio-zoom h-full w-full object-cover object-top"
          />
        </div>

        <div className="lg:col-span-7 lg:col-start-1 lg:row-start-1">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-band">
            {project.kicker}
          </p>
          <h3 className="mt-4 text-pretty text-2xl font-bold leading-tight tracking-tight text-band md:text-3xl">
            {project.title}
          </h3>

          <h4 className="mt-7 text-xs uppercase tracking-[0.16em] text-band-muted">
            MY ROLE
          </h4>
          <p className="mt-3 leading-relaxed text-band-muted">{project.role}</p>
        </div>

        <div className="lg:col-span-5 lg:col-start-8 lg:row-start-2">
          {project.metricsLabel ? (
            <h4 className="mb-5 text-xs uppercase tracking-[0.16em] text-band-muted">
              {project.metricsLabel}
            </h4>
          ) : null}
          {/* Values sit on `mt-auto` so they share a baseline even when a
              label wraps to two lines. */}
          <dl className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
            {project.metrics.map((metric) => (
              <div
                key={metric.label}
                className="flex flex-col border-t border-band/45 pt-4"
              >
                <dt className="text-xs uppercase tracking-[0.14em] text-band-muted">
                  {metric.label}
                </dt>
                <dd className="mt-auto pt-2 text-xl font-semibold tracking-tight text-band">
                  {metric.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="lg:col-span-7 lg:col-start-1 lg:row-start-2">
          <h4 className="mb-5 text-xs uppercase tracking-[0.16em] text-band-muted">
            {project.highlightsLabel}
          </h4>
          <dl className="grid gap-x-10 gap-y-5 sm:grid-cols-2">
            {project.highlights.map((highlight) => (
              <div
                key={highlight.title}
                className="border-t border-band/45 pt-4"
              >
                <dt className="text-sm font-medium text-band">
                  {highlight.title}
                </dt>
                <dd className="mt-1 text-sm leading-relaxed text-band-muted">
                  {highlight.detail}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="flex flex-col gap-3 border-t border-band/45 pt-7 sm:flex-row lg:col-span-12 lg:col-start-1 lg:row-start-3">
          <Button asChild>
            <Link
              href={project.slug}
              onClick={() =>
                trackCaseStudyClick(project.analyticsKey, project.title)
              }
            >
              View case study
              <span className="sr-only">: {project.title}</span>
              <ArrowRight
                className="transition-transform motion-safe:group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </Button>
          {liveUrl ? (
            <Button variant="outline" asChild>
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackExternalLink(liveUrl, project.analyticsKey)}
              >
                View live
                <span className="sr-only">: {project.title}</span>
                <ArrowUpRight aria-hidden="true" />
              </a>
            </Button>
          ) : null}
        </div>
      </div>
    </article>
  );
}

/**
 * When a case study route exists, one `Link` wraps the whole card so the
 * accessible name is the card copy and there is a single tab stop per project.
 */
function EarlierProjectCard({ project }: { project: EarlierProject }) {
  const body = (
    <>
      <div className="aspect-video overflow-hidden border-b-[3px] border-ink bg-cream">
        <HeroImage
          src={project.image}
          alt={project.imageAlt}
          sizes="(min-width: 768px) 50vw, 100vw"
          className="studio-zoom h-full w-full object-cover object-top"
        />
      </div>

      <div className="px-7 pt-7">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
          {project.kicker}
        </p>
        <h3 className="mt-3 text-xl font-semibold leading-snug text-foreground transition-colors group-hover:text-primary md:text-2xl">
          {project.title}
        </h3>
        <p className="mt-4 leading-relaxed text-muted-foreground">{project.summary}</p>
      </div>

      <div className="px-7 pb-7 pt-8">
        <h4 className="text-xs uppercase tracking-[0.16em] text-muted-foreground">
          {project.pointsLabel}
        </h4>
        <ul className="mt-4 space-y-2.5 border-t border-border/60 pt-4">
          {project.points.map((point) => (
            <li
              key={point}
              className="flex items-start gap-2.5 text-sm text-muted-foreground"
            >
              <span
                aria-hidden="true"
                className="mt-[0.45rem] h-1 w-1 shrink-0 rounded-full bg-primary"
              />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>

      {project.slug ? (
        <div className="flex items-center gap-2 border-t border-border/60 px-7 py-5 text-sm font-semibold text-primary">
          View case study
          <ArrowRight
            className="h-4 w-4 transition-transform motion-safe:group-hover:translate-x-1"
            aria-hidden="true"
          />
        </div>
      ) : (
        <div className="border-t border-border/60 px-7 py-5 text-sm text-muted-foreground">
          Named engagement · no separate case study page
        </div>
      )}
    </>
  );

  if (!project.slug) {
    return (
      <article
        id={project.analyticsKey === "pitney-bowes" ? "pitney-bowes" : undefined}
        className="studio-lift scroll-mt-24 overflow-hidden rounded-sm border border-ink/15 bg-studio-card text-ink md:row-span-4 md:grid md:grid-rows-subgrid"
      >
        {body}
      </article>
    );
  }

  return (
    <Link
      href={project.slug}
      onClick={() => trackCaseStudyClick(project.analyticsKey, project.title)}
      className="studio-lift group overflow-hidden rounded-sm border border-ink/15 bg-studio-card text-ink md:row-span-4 md:grid md:grid-rows-subgrid"
    >
      {body}
    </Link>
  );
}

export default function Work() {
  return (
    <SiteLayout currentPage="work">
      <PageSeo
        title="Case Studies | AI Product Validation and Product Strategy, Enterprise B2B | Ryan Winzenburg"
        description="Case studies in enterprise B2B product strategy: AI Product Validation, design systems, and product operating model across Fortune 50 and recent founder engagements."
        path="/work"
        ogImage="/images/work-hero.webp"
      />

      <PageHero
        variant="bleed"
        titleId="work-hero-title"
        eyebrow="Case studies"
        eyebrowNote={`${caseStudyCount} projects`}
        media={{
          src: "/images/work-hero.webp",
          focus: "50% 18%",
          alt: "A suited figure holds a light bulb in one hand and a spotlight in the other, surrounded by bottles, screens, and workshop tools.",
        }}
        title={<>What product strategy looks like in practice</>}
        lede={
          <>
            Enterprise B2B systems across telecom, healthcare, fintech, and
            enterprise software, plus recent products I founded. Each case study
            pairs the product decisions I led with the operating changes that
            made them hold.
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
                    placement: "work-hero",
                  })
                }
              >
                Book a strategy call
              </a>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/how-it-works">How it works</Link>
            </Button>
          </>
        }
        meta={<FactRow facts={heroFacts} />}
      />

      {/* Client decisions: CVS first, then Scale (Comcast / Kinetic) */}
      <Section tone="navy" labelledBy="featured-heading">
        <SectionHeading
          id="featured-heading"
          eyebrow="Client decisions"
          title="Product decisions and their results"
          lede="Each case pairs the decision with what changed."
        />
        <div className="space-y-10 md:space-y-12">
          {clientProjects.map((project, index) => (
            <Reveal key={project.slug} delay={index * 70}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Founder work: clearly labeled, never external client results */}
      <Section tone="navy" labelledBy="founded-heading">
        <SectionHeading
          id="founded-heading"
          eyebrow="Founder work"
          title="Products I designed, built, and shipped"
          lede="My own products. These show documented tradeoffs from founder work, not external client results."
        />
        <div className="space-y-10 md:space-y-12">
          {foundedProjects.map((project, index) => (
            <Reveal key={project.slug} delay={index * 70}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Credential card: Pitney Bowes (plain text, unlinked) */}
      <Section tone="slate" labelledBy="earlier-heading">
        <SectionHeading
          id="earlier-heading"
          eyebrow="Credential"
          title="Enterprise software experience"
          lede="Named engagement without a separate case study page."
        />
        <Reveal>
          <div className="grid gap-8 md:max-w-xl">
            {earlierProjects.map((project) => (
              <EarlierProjectCard key={project.analyticsKey} project={project} />
            ))}
          </div>
        </Reveal>
      </Section>

      {/* CTA */}
      <Section tone="muted" compact labelledBy="work-cta-heading">
        <div className="mx-auto max-w-3xl text-center">
          <SectionTitle id="work-cta-heading">
            A product decision you need to test
          </SectionTitle>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            If your team is about to fund a direction and part of it is still a guess, tell me about it. I'll say whether I can help.
          </p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <Button size="lg" asChild>
              <a
                href={CALENDLY_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackCalendlyClick("Book a strategy call", {
                    placement: "work-final-cta",
                  })
                }
              >
                Book a strategy call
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
