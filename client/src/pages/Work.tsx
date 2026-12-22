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

/**
 * Client decisions lead. CVS/Aetna first, then Pitney Bowes, then Run-stage design system work
 * (Comcast / Kinetic UI), then clearly labeled founder products.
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
    slug: "/case-study/pitney-bowes",
    kicker: "ENTERPRISE · DESIGN SYSTEMS · 2012 TO 2015",
    title: "Pitney Bowes Design System",
    image: "/images/services-hero.webp",
    imageAlt: "Illustration representing enterprise product and design system work",
    role: "Led the design system rollout across 300+ products so teams stopped rebuilding the same screens.",
    metricsLabel: "SELECTED OUTCOMES",
    metrics: [
      { value: "300+", label: "Products on the system" },
      { value: "~50%", label: "Less development time" },
      { value: "2012 to 2015", label: "Principal UX Strategist tenure" },
    ],
    highlightsLabel: "WHAT CHANGED",
    highlights: [
      {
        title: "Shared system",
        detail: "Led the design system rollout so teams stopped rebuilding the same screens.",
      },
      {
        title: "Consistency at scale",
        detail: "Each new initiative ships faster and stays consistent across products.",
      },
      {
        title: "Role",
        detail: "Principal User Experience Strategist, Pitney Bowes Software, 2012 to 2015.",
      },
    ],
    analyticsKey: "pitney-bowes",
  },
  {
    slug: "/case-study/comcast-design-system",
    kicker: "RUN · FORTUNE 50 TELECOM · 2024",
    title: "Comcast Business Design System",
    image: "/project-comcast-design-system.webp",
    imageAlt: "Comcast Business Storybook Enterprise User Management table",
    role: "Used AI tools to help build out the design system, designed Voice components, and was part of the review team for other products. Also rapidly prototyped the AI virtual assistant for Comcast Business. Contributed inside the existing organization; did not own the design system. Kinetic UI is separate Run work.",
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
    kicker: "RUN · SERIES C SAAS · 2024",
    title: "Kinetic UI Design System",
    image: "/images/kinetic-ui-site-hero.webp",
    imageAlt: "The kinetic-ui.com home page: Ship on-brand UI without the rework",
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
    liveUrl: "https://kinetic-ui.com",
    analyticsKey: "saas-design-system",
  },
];

/** Products I founded. Clearly labeled so they are never read as client results. */
const foundedProjects: Project[] = [
  {
    slug: "/case-study/winzinvest",
    kicker: "FOUNDER WORK · FINTECH · 2024 to present",
    title: "Winzinvest: Execution Controls for RIAs",
    image: "/images/winzinvest-hero-2026.webp",
    imageAlt: "Winzinvest execution platform for RIAs",

    role: "Founder and product lead. AI-assisted product development and GTM for a rules-based trade execution platform for RIAs and family offices. Trading and investment decisions stay rules-based; there is no AI in that path. Founder work, not an external client engagement. Winzinvest is software, not an investment adviser.",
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
    title: "Kinlet: removing demo features that failed caregiver use",
    image: "/images/kinlet-hero-2026.webp",
    imageAlt: "Kinlet peer support product for dementia caregivers",

    role: "Removed features that looked strong in demos and failed in real caregiver use. Solo founder work on product strategy, UX, and full-stack delivery. Not an external client engagement.",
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
    imageAlt:
      "Foundpath homepage leading with individuals: You know what you're done with. Find out what you want next.",

    role: "Solo founder, product strategy, UX design, full-stack development, and AI orchestration. Designed and built guided interviews and workbooks for finding meaningful work at any point, then ran a free beta with real users. The live site leads with individuals, with paths for changing careers and retiring. Coaches remain a secondary path. Founder work, not an external client engagement.",
    metricsLabel: "WHAT CHANGED",
    metrics: [
      { value: "~45 min", label: "Guided interview" },
      { value: "Beta", label: "Free, no marketing" },
      { value: "Individuals", label: "Lead buyer direction" },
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
        detail:
          "Site now leads with individuals; coaches remain a secondary path",
      },
    ],
    liveUrl: "https://foundpath.app",
    analyticsKey: "foundpath",
  },
  {
    slug: "/case-study/camp-luxe",
    kicker: "FOUNDER WORK · HOSPITALITY · DECEMBER 2026",
    title: "Camp Luxe: a direct booking business for property managers",
    image: "/images/camp-luxe-for-hosts-hero-2026.webp",
    imageAlt: "Camp Luxe for hosts homepage hero with the headline More bookings that don't pay Airbnb 15%",

    role: "Camp Luxe helps property managers and hosts build a direct booking channel they own and pay less in platform fees. The owner's vacation rentals at camp-luxe.com are the proof of concept.",
    metrics: [
      { value: "Direct booking site and host offer live December 2026", label: "Launched" },
      {
        value: "Live booking calendar on every property page",
        label: "Booking",
      },
    ],
    highlightsLabel: "HOW",
    highlights: [
      {
        title: "Direct booking for property managers",
        detail:
          "Camp Luxe for hosts sets up a direct booking site and tracking on the software a manager already uses",
      },
      {
        title: "Proof of concept",
        detail:
          "camp-luxe.com takes bookings on every property page with a live calendar",
      },
      {
        title: "Customer costs",
        detail:
          "Local guides, guest ratings and booking on the page help travelers and hosts find and trust an independent brand",
      },
    ],
    liveUrl: "https://camp-luxe.com/for-hosts",
    analyticsKey: "camp-luxe",
  },
];

const projects: Project[] = [...clientProjects, ...foundedProjects];

const caseStudyCount = projects.length;

/**
 * Every fact here is already asserted by a card on this page: the counts come
 * from the arrays above, the years and sectors from the project kickers.
 */
const heroFacts: Fact[] = [
  {
    label: "Case studies",
    value: `${caseStudyCount}`,
    note: `${clientProjects.length} client, ${foundedProjects.length} founder`,
  },
  { label: "Span", value: "2012 to present" },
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
            Result
          </h4>
          <dl className="mt-3 grid gap-x-8 gap-y-6 sm:grid-cols-2">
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

          <h4 className="mt-8 text-xs uppercase tracking-[0.16em] text-band-muted">
            Decision
          </h4>
          <p className="mt-3 leading-relaxed text-band-muted">{project.role}</p>

          <h4 className="mt-8 text-xs uppercase tracking-[0.16em] text-band-muted">
            How
          </h4>
          <dl className="mt-3 grid gap-x-10 gap-y-5 sm:grid-cols-2">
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

      {/* Client decisions: CVS first, then Run (Comcast / Kinetic) */}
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

      {/* Founder work: clearly labeled, never external client results.
          Hairline separates this navy band from the client navy band above. */}
      <Section
        tone="navy"
        labelledBy="founded-heading"
        className="border-t border-band/30"
      >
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
