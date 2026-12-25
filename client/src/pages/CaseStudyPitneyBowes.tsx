import { Link } from "wouter";
import PageSeo from "@/components/PageSeo";
import { CALENDLY_URL, trackCalendlyClick } from "@/lib/calendly";
import { Button } from "@/components/ui/button";

const CASE_STUDY_PATH = "/case-study/pitney-bowes";
const CASE_STUDY_TITLE = "Pitney Bowes Design System | Ryan Winzenburg";
const CASE_STUDY_DESCRIPTION =
  "Led the design system rollout across 300+ products at Pitney Bowes Software, cutting development time by roughly 50%.";
const CASE_STUDY_OG_IMAGE = "/images/services-hero.webp";

const caseStudyJsonLd: Record<string, unknown>[] = [
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://winzenburg.com/" },
      { "@type": "ListItem", position: 2, name: "Work", item: "https://winzenburg.com/work" },
      {
        "@type": "ListItem",
        position: 3,
        name: "Pitney Bowes",
        item: "https://winzenburg.com/case-study/pitney-bowes",
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    headline: "Pitney Bowes Design System",
    description: CASE_STUDY_DESCRIPTION,
    url: "https://winzenburg.com/case-study/pitney-bowes",
    image: "https://winzenburg.com/images/services-hero.webp",
  },
];

/**
 * Copy on this page is limited to facts already published on the site
 * (About timeline, Home results, Consulting design systems proof).
 */
export default function CaseStudyPitneyBowes() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <PageSeo
        title={CASE_STUDY_TITLE}
        description={CASE_STUDY_DESCRIPTION}
        path={CASE_STUDY_PATH}
        ogImage={CASE_STUDY_OG_IMAGE}
        ogType="article"
        jsonLd={caseStudyJsonLd}
      />

      <div className="fixed top-6 left-6 z-50">
        <Link
          href="/work"
          className="flex items-center gap-2 rounded-full border border-ink/15 bg-paper px-4 py-2 text-ink shadow-sm transition-colors duration-200 hover:border-ink/35 hover:bg-studio-card"
        >
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M10 19l-7-7m0 0l7-7m-7 7h18"
            />
          </svg>
          <span className="text-sm font-medium">Back to Work</span>
        </Link>
      </div>

      <section className="border-b border-border/40 bg-paper pt-28 pb-16">
        <div className="container mx-auto max-w-3xl px-6">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-muted-foreground">
            Enterprise · Design systems · 2012 to 2015
          </p>
          <h1 className="mt-4 font-serif text-4xl font-bold tracking-tight md:text-5xl">
            Pitney Bowes: each new initiative ships faster and stays consistent
          </h1>
          <p className="mt-6 text-xl leading-relaxed text-muted-foreground">
            A design system rolled out across 300+ products cut development time
            by roughly 50%.
          </p>
        </div>
      </section>

      <section className="py-12 border-b border-border/40">
        <div className="container mx-auto max-w-3xl px-6">
          <div className="grid gap-8 sm:grid-cols-3">
            <div>
              <p className="text-sm font-semibold text-muted-foreground">Result</p>
              <p className="mt-2 text-lg font-semibold">
                Roughly 50% less development time
              </p>
            </div>
            <div>
              <p className="text-sm font-semibold text-muted-foreground">Scope</p>
              <p className="mt-2 text-lg font-semibold">300+ products</p>
            </div>
            <div>
              <p className="text-sm font-semibold text-muted-foreground">Role</p>
              <p className="mt-2 text-lg font-semibold">
                Principal User Experience Strategist
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto max-w-3xl px-6 space-y-10">
          <div>
            <h2 className="font-serif text-3xl font-bold">Result</h2>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              A design system rolled out across 300+ products cut development
              time by roughly 50%.
            </p>
          </div>
          <div>
            <h2 className="font-serif text-3xl font-bold">Decision</h2>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              Lead a shared design system so teams stopped rebuilding the same
              screens and re-arguing the same decisions.
            </p>
          </div>
          <div>
            <h2 className="font-serif text-3xl font-bold">How</h2>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              As Principal User Experience Strategist at Pitney Bowes Software
              from 2012 to 2015, I led the design system rollout across 300+
              products. The outcome: each new initiative ships faster and stays
              consistent.
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-border/40 bg-muted/30 py-16">
        <div className="container mx-auto max-w-3xl px-6">
          <h2 className="font-serif text-2xl font-bold">
            Need the next initiative to ship faster and stay consistent?
          </h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            A design system setup takes four weeks, and I can stay on monthly
            while your teams move{"\u00a0"}over.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button asChild>
              <a
                href={CALENDLY_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackCalendlyClick("Book a strategy call", {
                    placement: "case-study-pitney-bowes",
                    service: "design-systems",
                  })
                }
              >
                Book a strategy call
              </a>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/consulting#design-systems">See consulting</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
