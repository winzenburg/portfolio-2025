import CaseStudyTop from "@/components/CaseStudyTop";
import { Link } from "wouter";
import HeroImage from "@/components/HeroImage";
import PageSeo from "@/components/PageSeo";
import { CALENDLY_URL, trackCalendlyClick } from "@/lib/calendly";

const BASE = import.meta.env.BASE_URL;

const CASE_STUDY_PATH = "/case-study/foundpath";
const CASE_STUDY_TITLE =
  "Foundpath: Validating an AI-Assisted Interview | Ryan Winzenburg";
const CASE_STUDY_DESCRIPTION =
  "Foundpath is guided interviews and workbooks for finding meaningful work at any point. The live site leads with individuals, with paths for changing careers and retiring. Coaches remain a secondary path.";
const CASE_STUDY_OG_IMAGE = "/images/foundpath-hero-2026.webp";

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
        name: "Foundpath",
        item: "https://winzenburg.com/case-study/foundpath",
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    headline: "Foundpath: Validating an AI-Assisted Interview",
    description: CASE_STUDY_DESCRIPTION,
    url: "https://winzenburg.com/case-study/foundpath",
    image: "https://winzenburg.com/images/foundpath-hero-2026.webp",
  },
];

export default function CaseStudyFoundpath() {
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

      <CaseStudyTop />

      <section className="studio-case-hero studio-case-hero--framed">
        <div className="studio-case-art">
          <HeroImage
            src="/images/foundpath-hero-2026.webp"
            alt="Foundpath homepage leading with individuals: You know what you're done with. Find out what you want next."
            sizes="100vw"
            className="h-full w-full"
          />
        </div>
        <div className="studio-case-copy mx-auto max-w-4xl px-6 text-center">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.1em] text-clay">
              Founder work · AI-native product · 2026
            </p>

          <h1 className="mb-6 text-balance font-display text-4xl md:text-6xl">
            Foundpath
          </h1>
          <p className="mb-3 text-sm font-medium uppercase tracking-widest text-muted-foreground">
            Validating an AI-assisted interview
          </p>
          <p className="mx-auto mb-10 max-w-2xl text-xl leading-relaxed text-muted-foreground">
            Foundpath is guided interviews and workbooks for finding meaningful
            work at any point, including a guided interview of about 45 minutes
            that ends in an AI-written report. I designed and built it. Once the
            first version worked, I ran a free beta and looked at what real
            users did. The live site now leads with individuals: a next chapter
            in their work, or after it.
          </p>

          <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href="https://foundpath.app"
              target="_blank"
              rel="noopener noreferrer"
              className="ds-button ds-button--primary ds-button--lg"
            >
              View Foundpath
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                />
              </svg>
            </a>
            <a
              href={CALENDLY_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackCalendlyClick("Talk through your product bet")}
              className="ds-button ds-button--secondary ds-button--lg"
            >
              Talk through your product bet
            </a>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-4xl px-6 py-16">
        <section className="mb-16">
          <h2 className="mb-6 font-display text-4xl font-medium">The product bet</h2>
          <div className="prose prose-lg max-w-none">
            <p className="mb-4 leading-relaxed text-muted-foreground">
              <a
                href="https://foundpath.app"
                target="_blank"
                rel="noopener noreferrer"
                className="text-warning underline-offset-4 hover:underline"
              >
                Foundpath
              </a>{" "}
              started as a product for individuals working out a career change
              on their own. They answer guided questions about their history,
              what gives them energy, and what they want next, typed or talked
              through. AI turns those answers into a written report with paths
              worth exploring.
            </p>
            <p className="leading-relaxed text-muted-foreground">
              The interview worked. The buyer was less clear. Someone doing
              career discovery alone tends to pay once and move on, and I needed
              to know who the product was really for before putting more time
              into marketing.
            </p>
          </div>
        </section>

        <figure className="mb-16 overflow-hidden rounded-lg border border-warning-line">
          <img
            loading="lazy"
            src={`${BASE}images/08_interview_ui.webp`}
            alt="Foundpath interview UI with the active question and coach reflection panel"
            className="w-full"
          />
          <figcaption className="bg-muted px-5 py-3 text-sm italic text-muted-foreground">
            Interview screen: guided question in the center, coach reflection on
            the side
          </figcaption>
        </figure>

        <section className="mb-16">
          <h2 className="mb-6 font-display text-4xl font-medium">What I tested</h2>
          <div className="prose prose-lg max-w-none">
            <p className="mb-4 leading-relaxed text-muted-foreground">
              In a free beta with no marketing, 12 of 30 real users completed
              the interview; 10 received a written report.
            </p>
            <p className="mb-4 leading-relaxed text-muted-foreground">
              One certified coach completed the interview and rated it 7/10.
              That gave me a trained coach&apos;s read of the output without
              putting a name on the page.
            </p>
            <p className="mb-4 leading-relaxed text-muted-foreground">
              The beta session review also surfaced two concrete product issues.
              Early drop-off clustered in the first few questions: 7 of 9
              partial sessions stopped by question 4. And the AI coach&apos;s
              reflections after each answer leaned on the same openings; about
              44% started with &quot;it sounds like...&quot;, so the voice read
              as repetitive even when the follow-ups drew out more detail.
            </p>
            <p className="leading-relaxed text-muted-foreground">
              Both findings led directly to product fixes: tightening the
              early-question flow, and varying the AI reflection voice. Of the
              career frameworks behind the interview, only some showed up as
              named sections in the finished reports, which also shaped how I
              read the output.
            </p>
          </div>
        </section>

        <section className="mb-16">
          <h2 className="mb-6 font-display text-4xl font-medium">What changed</h2>
          <div className="prose prose-lg max-w-none">
            <p className="mb-4 leading-relaxed text-muted-foreground">
              After the beta I pointed the product at coaches. The written
              report already read like something a coach would want, a coach
              works with many clients, and coaches are well placed to judge
              whether the output is any good.
            </p>
            <p className="leading-relaxed text-muted-foreground">
              The live site now leads with individuals. The homepage opens on a
              next chapter in your work, or after it, with paths for changing
              careers and retiring. Coaches remain a secondary path: a coach
              sends a client a private link, the client does the interview on
              their own time, and the coach gets a written brief.
            </p>
          </div>
        </section>

        <div className="mb-16 grid gap-8 md:grid-cols-2">
          <figure className="overflow-hidden rounded-lg border border-warning-line">
            <img
              loading="lazy"
              src={`${BASE}images/foundpath_invite_form.webp`}
              alt="Foundpath coach invite form on a demo coach account, with placeholder client email"
              className="w-full"
            />
            <figcaption className="bg-muted px-5 py-3 text-sm italic text-muted-foreground">
              Coach invite form: demo coach account with a placeholder email
              only. Sending a private link uses one report credit.
            </figcaption>
          </figure>
          <figure className="overflow-hidden rounded-lg border border-warning-line">
            <img
              loading="lazy"
              src={`${BASE}images/foundpath_brief_sample.webp`}
              alt="Foundpath career brief composite sample published on foundpath.app/sample-brief"
              className="w-full"
            />
            <figcaption className="bg-muted px-5 py-3 text-sm italic text-muted-foreground">
              Coach brief composite sample published on{" "}
              <a
                href="https://foundpath.app/sample-brief"
                target="_blank"
                rel="noopener noreferrer"
                className="text-warning underline-offset-4 hover:underline"
              >
                foundpath.app/sample-brief
              </a>
              . Not a real client.
            </figcaption>
          </figure>
        </div>

        <section className="mb-16">
          <h2 className="mb-6 font-display text-4xl font-medium">Where it landed</h2>
          <div className="prose prose-lg max-w-none">
            <p className="leading-relaxed text-muted-foreground">
              The live product now leads with individuals finding meaningful
              work at any point, including changing careers and retiring. The
              coach path is still there as a secondary option. The beta figures
              above are the evidence from that first round of real use.
            </p>
          </div>
        </section>

        <section className="rounded-lg border border-warning-line bg-warning-tint p-8 md:p-10">
          <h2 className="mb-4 font-display text-3xl font-medium">
            Have a product bet to test?
          </h2>
          <p className="mb-6 leading-relaxed text-muted-foreground">
            Product Validation tests whether a new feature, workflow or AI
            capability holds up with real users before your engineers spend a quarter building it. It
            runs 4 weeks, starts at $24,000, and ends with a go, no-go, or
            pivot call and a tested prototype.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href={CALENDLY_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackCalendlyClick("Talk through your product bet")}
              className="ds-button ds-button--primary ds-button--lg"
            >
              Talk through your product bet
            </a>
            <Link
              href="/consulting#product-validation"
              className="ds-button ds-button--secondary ds-button--lg"
            >
              See Product Validation
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
