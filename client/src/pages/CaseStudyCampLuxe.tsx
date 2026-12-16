import type { ReactNode } from "react";
import { Link } from "wouter";
import HeroImage from "@/components/HeroImage";
import PageSeo from "@/components/PageSeo";
import { CALENDLY_URL, trackCalendlyClick } from "@/lib/calendly";

const CASE_STUDY_PATH = "/case-study/camp-luxe";
const CASE_STUDY_TITLE =
  "Camp Luxe: Rebuilding Direct Booking for Two Vacation Rentals | Ryan Winzenburg";
const CASE_STUDY_DESCRIPTION =
  "The owner rebuilt the direct-booking business for two vacation rentals in a day, tested every assumption against live prices, and turned the result into a service for other hosts.";
const CASE_STUDY_OG_IMAGE = "/images/camp-luxe-hero-2026.webp";

const CAMP_LUXE_URL = "https://camp-luxe.com/";
const CAMP_LUXE_HOSTS_URL = "https://camp-luxe.com/for-hosts";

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
        name: "Camp Luxe",
        item: "https://winzenburg.com/case-study/camp-luxe",
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    headline: "Camp Luxe: Rebuilding Direct Booking for Two Vacation Rentals",
    description: CASE_STUDY_DESCRIPTION,
    url: "https://winzenburg.com/case-study/camp-luxe",
    image: "https://winzenburg.com/images/camp-luxe-hero-2026.webp",
  },
];

const linkClass = "text-amber-700 underline-offset-4 hover:underline";
const paragraphClass = "mb-4 leading-relaxed text-muted-foreground";
const listClass = "mb-4 space-y-3 pl-6 leading-relaxed text-muted-foreground";

function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>
      {children}
    </a>
  );
}

function CaseSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mb-16">
      <h2 className="mb-6 font-serif text-4xl font-bold">{title}</h2>
      <div className="prose prose-lg max-w-none">{children}</div>
    </section>
  );
}

const ExternalIcon = () => (
  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
    />
  </svg>
);

export default function CaseStudyCampLuxe() {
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
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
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

      <section
        className="studio-case-hero studio-case-hero--framed relative flex min-h-[70vh] items-center justify-center overflow-hidden"
        style={{ "--case-hero-matte": "#fbf6ea" } as React.CSSProperties}
      >
        <div className="absolute inset-0">
          <HeroImage
            src="/images/camp-luxe-hero-2026.webp"
            alt="Camp Luxe homepage hero: an aerial view of a midcentury house in the trees, with the headline Stay in the trees, close to everything"
            sizes="100vw"
            className="h-full w-full object-contain"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-background/60 to-background" />
        <div className="relative z-10 mx-auto max-w-4xl px-6 pb-16 pt-24 text-center">
          <div className="mb-6 inline-block rounded-full border border-amber-500/30 bg-amber-500/15 px-4 py-2">
            <span className="text-sm font-medium tracking-wider text-amber-700">
              FOUNDER WORK · SHORT-TERM RENTALS · DECEMBER 2026
            </span>
          </div>

          <h1 className="mb-4 font-serif text-5xl font-bold tracking-tight md:text-7xl">
            Camp Luxe
          </h1>
          <p className="mx-auto mb-3 max-w-2xl text-sm font-medium uppercase tracking-widest text-muted-foreground">
            Rebuilding direct booking for two vacation rentals, then turning it
            into a service
          </p>
          <div className="mx-auto mb-8 h-px w-12 bg-amber-600" />
          <p className="mx-auto mb-10 max-w-2xl text-xl leading-relaxed text-muted-foreground">
            The owner rebuilt the direct-booking business for two vacation
            rentals in a day, tested every assumption against live prices, and
            turned the result into a service for other hosts.
          </p>

          <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={CAMP_LUXE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-amber-600 px-6 py-3 font-semibold text-black transition-colors hover:bg-amber-500"
            >
              View Camp Luxe
              <ExternalIcon />
            </a>
            <a
              href={CAMP_LUXE_HOSTS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-muted px-6 py-3 font-semibold text-foreground transition-colors hover:bg-white/15"
            >
              View Camp Luxe for hosts
              <ExternalIcon />
            </a>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-4xl px-6 py-16">
        <CaseSection title="The problem">
          <p className={paragraphClass}>
            The owner has run short-term rentals through Camp Luxe for 9 years.
            Today there are two homes: a midcentury house in Rossville, Georgia,
            outside Chattanooga, and an A-frame near Lake Tuscaloosa in Alabama.
            Rates, calendars and payments run through Hospitable, and PriceLabs
            sets nightly prices.
          </p>
          <p className={paragraphClass}>
            The starting ask was simple: drive more bookings. The first look
            showed the real problem was further up the funnel.
          </p>
          <ul className={`${listClass} list-disc`}>
            <li>
              <strong className="text-foreground">No one could book on the Camp Luxe site.</strong>{" "}
              Every Book and Check Rates button on camp-luxe.com pointed to an
              old booking engine that no longer loaded. The site still listed
              three cities Camp Luxe no longer operates in and didn&apos;t show
              either current home.
            </li>
            <li>
              <strong className="text-foreground">One home was close to empty.</strong>{" "}
              The Lake Tuscaloosa A-frame was 10% booked for the next 30 days
              and 5% for the next 60. Its Airbnb listing carried a quality
              warning, and Alabama missing the football playoff took away the
              home event the owner would usually count on.
            </li>
            <li>
              <strong className="text-foreground">Every booking paid a platform.</strong>{" "}
              With no working site, every stay came through Airbnb or Vrbo and
              paid their fees.
            </li>
          </ul>
        </CaseSection>

        <CaseSection title="Role and approach">
          <p className={paragraphClass}>
            The owner was the product owner and the customer at the same time,
            setting direction and making every call on money, pricing and
            anything that went out in the business&apos;s name. AI agents did the
            research, read the settings in the booking and pricing tools, built
            the site and drafted the outreach. Each step went back to the owner
            for a yes before it went live.
          </p>
          <p className={paragraphClass}>
            The approach was the same one the owner uses with clients:
          </p>
          <ol className={`${listClass} list-decimal`}>
            <li>Fix what&apos;s broken before spending on growth.</li>
            <li>Check each assumption against live data before building on it.</li>
            <li>
              Rank work by bookings gained per hour of the owner&apos;s time,
              for a one-person operation.
            </li>
            <li>Ship, measure, then decide what comes next.</li>
          </ol>
          <p className={paragraphClass}>
            Most of what follows happened on a single day, December 15, 2026.
          </p>
        </CaseSection>

        <CaseSection title="What was learned">
          <p className={paragraphClass}>
            <strong className="text-foreground">
              The site, not the marketing, was the bottleneck.
            </strong>{" "}
            More traffic to a site where nobody can book is wasted spend. The
            first job was a working booking path on every home page.
          </p>
          <p className={paragraphClass}>
            <strong className="text-foreground">
              Direct booking won&apos;t fix next month.
            </strong>{" "}
            A new site with no reviews, no Google presence and no email list
            gets very few bookings in its first 60 days. The near-term revenue
            for the empty home had to come from Airbnb ranking, price and a
            monthly guest. Direct booking is the long game.
          </p>
          <p className={paragraphClass}>
            <strong className="text-foreground">The pricing assumption was wrong.</strong>{" "}
            The plan assumed booking direct was about 15% cheaper, because the
            pricing tools mark up Airbnb and not the direct site. Comparing real
            quotes for the same home and dates showed a February weekend cost
            $1,224.84 direct and $1,137 on Airbnb, both before tax. A guest
            would have paid about $88 more to book direct. Fees and discounts
            were stacking in ways the settings screen didn&apos;t show. A
            &quot;book direct and save&quot; promise would have been false.
          </p>
          <p className={paragraphClass}>
            <strong className="text-foreground">Monthly guests need their own price.</strong>{" "}
            The monthly discount was a flat 20 to 22% off the nightly rate, a
            rule of thumb rather than a market rate. Fixed monthly prices came
            from local furnished-rental comparisons instead: $3,200 a month at
            the A-frame and $4,200 at the Chattanooga home, utilities included.
          </p>
          <p className={paragraphClass}>
            <strong className="text-foreground">
              Paying agents for referrals can get them in trouble.
            </strong>{" "}
            Real estate agents are a natural source of monthly guests (people
            between homes). In Alabama and Georgia, agents generally can&apos;t
            take payment from anyone but their own broker. So the incentive went
            to the guest instead: a $150 credit on their first month. The agent
            looks good to their client and nobody has to disclose anything.
            (Read from the state codes; not legal advice.)
          </p>
          <p className={paragraphClass}>
            <strong className="text-foreground">
              Partner lists look bigger than they are.
            </strong>{" "}
            The list held 41 local partners. 29 had no usable email, which
            meant calls and forms. That changed the plan from &quot;send to
            everyone&quot; to a ranked list sent in daily waves.
          </p>
        </CaseSection>

        <CaseSection title="Strategy decisions">
          <ul className={`${listClass} list-disc`}>
            <li>
              <strong className="text-foreground">Own the site, keep the booking engine.</strong>{" "}
              The choice was a custom site on Netlify with a Hospitable booking
              calendar embedded on each home&apos;s page, over Hospitable&apos;s
              template site. The custom site handles local guides and search
              much better, and rates, calendars and payments still stay in one
              place. Email stayed where it was; only the web records moved.
            </li>
            <li>
              <strong className="text-foreground">Make booking direct honestly cheaper.</strong>{" "}
              Camp Luxe moved to a plan where it pays the platform fee instead
              of passing a service fee to the guest, and the direct-site markup
              at the Chattanooga home dropped from 4% to 2%. The same February
              weekend now quotes $1,126.20 direct before tax, about $10 under
              Airbnb. The same promise wasn&apos;t made for the A-frame, where
              Airbnb&apos;s discounts still win.
            </li>
            <li>
              <strong className="text-foreground">Make the terms no stricter than Airbnb&apos;s.</strong>{" "}
              Direct guests now get a full refund 30 or more days out, matching
              what a nervous first-time guest expects. A $500 deposit on direct
              stays covers the protection Airbnb would otherwise provide.
            </li>
            <li>
              <strong className="text-foreground">Fix the empty home where its guests actually are.</strong>{" "}
              For the A-frame, the price floor dropped from $139 to $132, 2 to 4
              night gaps can now book, two Airbnb discounts are on for January,
              a non-refundable option was added, and the home is listed for
              monthly stays.
            </li>
            <li>
              <strong className="text-foreground">Only show what&apos;s true.</strong>{" "}
              The Chattanooga page shows its real Airbnb rating (4.76 from 105
              guests). The A-frame&apos;s page shows no rating until it
              recovers. No savings claim went on the site until live quotes
              backed it.
            </li>
            <li>
              <strong className="text-foreground">Partners in waves, not a blast.</strong>{" "}
              A few relocation and temporary-housing contacts went out on day
              one. The rest go out in daily waves the first week of January,
              monthly-housing partners first, because that&apos;s what fills the
              empty home in winter.
            </li>
          </ul>
        </CaseSection>

        <CaseSection title="What was designed and built">
          <p className={paragraphClass}>
            <strong className="text-foreground">For guests (camp-luxe.com):</strong>
          </p>
          <ul className={`${listClass} list-disc`}>
            <li>A new site with a page per home, each with a live price and booking calendar</li>
            <li>Local guides for Chattanooga and Lake Tuscaloosa</li>
            <li>A monthly-stays page with real monthly prices</li>
            <li>
              FAQ, contact form, email sign-up and analytics, so every visit and
              inquiry can be traced to a source
            </li>
            <li>
              Redirects from the old city pages, a new ridgeline logo, and a
              design that works on a phone first
            </li>
            <li>
              One-page monthly rate sheets for each home, for relocation agents,
              corporate housing firms and the university
            </li>
          </ul>
          <p className={paragraphClass}>
            <strong className="text-foreground">For the business:</strong>
          </p>
          <ul className={`${listClass} list-disc`}>
            <li>
              A settings review of the booking and pricing tools, with each
              change made and its undo recorded
            </li>
            <li>A ranked 2-week, 30-day and 90-day plan</li>
            <li>A partner outreach kit with drafts, call notes and a send schedule</li>
          </ul>
          <p className={paragraphClass}>
            <strong className="text-foreground">
              For other hosts (Camp Luxe for hosts):
            </strong>
          </p>
          <p className={paragraphClass}>
            Once the owner&apos;s own setup worked, the pattern was clear. Small
            vacation rental managers pay about 15.5% of each booking to Airbnb.
            A read of 40 small and mid-size manager sites found most showed no
            reviews, about a dozen made guests call or send an inquiry to book,
            few had an email sign-up and almost none offered monthly stays. They
            have the software. What they lack is someone to set it up well.
          </p>
          <p className={paragraphClass}>
            So the same work was packaged as a small service for vacation rental
            managers, Camp Luxe for hosts, and first emails went to seven
            regional property managers. The pitch makes no promise about booking
            numbers. It shows the work, and Camp Luxe is the live case study.
          </p>
          <p className={paragraphClass}>
            <ExternalLink href={CAMP_LUXE_HOSTS_URL}>
              See Camp Luxe for hosts
            </ExternalLink>
          </p>
        </CaseSection>

        <CaseSection title="Results so far">
          <p className={paragraphClass}>
            It&apos;s early. Everything above went live on December 15, 2026, so
            there are no booking or revenue results yet, and none will be
            claimed until there&apos;s data.
          </p>
          <p className={paragraphClass}>What&apos;s shipped:</p>
          <ul className={`${listClass} list-disc`}>
            <li>camp-luxe.com is live on HTTPS with working direct booking on both homes</li>
            <li>
              Booking direct at the Chattanooga home now costs less than Airbnb
              for the dates tested (checked December 15, 2026)
            </li>
            <li>Pricing, cancellation and deposit settings changed on both homes</li>
            <li>Monthly listings live at the new prices</li>
            <li>The for-hosts service is live, with first outreach sent</li>
          </ul>
          <p className={paragraphClass}>What&apos;s being measured from that baseline:</p>
          <ol className={`${listClass} list-decimal`}>
            <li>Direct share of booked nights and revenue</li>
            <li>Site visits by source, and calendar visits that become bookings</li>
            <li>Inquiries and email sign-ups</li>
            <li>Google Vacation Rentals impressions, clicks and bookings</li>
            <li>Bookings from partner links</li>
            <li>Monthly-stay inquiries and signed stays</li>
            <li>A-frame occupancy for the next 30 and 60 days (10% and 5% at the start)</li>
            <li>Platform fees avoided</li>
          </ol>
          <p className={paragraphClass}>
            The 90-day targets: the A-frame above 40% booked for the next 30
            days, its Airbnb warning gone, the first three direct bookings, one
            stay of 28 nights or more, and the first 50 email sign-ups.
          </p>
        </CaseSection>

        <CaseSection title="What's next">
          <ul className={`${listClass} list-disc`}>
            <li>Partner waves the first week of January 2027</li>
            <li>The site verified in Google Search Console</li>
            <li>
              Event pages for game weekends and the Chattanooga races and
              tournaments that bring many of Camp Luxe&apos;s guests
            </li>
            <li>
              Automatic review requests after each stay, and a note to past
              guests who opted in
            </li>
            <li>Fixing the A-frame&apos;s Airbnb quality issues</li>
            <li>
              A 90-day snapshot in mid-March 2027, the first point where this
              case study can show honest numbers
            </li>
          </ul>
        </CaseSection>

        <CaseSection title="What this shows about the approach">
          <ul className={`${listClass} list-disc`}>
            <li>
              A business problem gets treated as a product problem: find where
              the funnel breaks before adding traffic.
            </li>
            <li>
              Assumptions get tested against live data. The pricing check
              reversed the original plan.
            </li>
            <li>
              The design is built for trust: honest prices, real reviews, terms
              that don&apos;t scare a first-time guest.
            </li>
            <li>
              AI agents compress weeks of research, setup and build into days,
              and the decisions stay with the person who owns the outcome.
            </li>
          </ul>
        </CaseSection>

        <section className="rounded-xl border border-amber-600/40 bg-gradient-to-br from-amber-900/10 to-orange-900/10 p-8 md:p-10">
          <h2 className="mb-4 font-serif text-3xl font-bold">
            Have a product problem hiding behind a growth problem?
          </h2>
          <p className="mb-6 leading-relaxed text-muted-foreground">
            If more traffic isn&apos;t fixing the numbers, the break may be
            earlier in the funnel. Tell Ryan what you&apos;re seeing, and
            he&apos;ll say whether he can help.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href={CALENDLY_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackCalendlyClick("Book a strategy call", {
                  placement: "case-study-camp-luxe",
                })
              }
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-amber-600 px-6 py-3 font-semibold text-black transition-colors hover:bg-amber-500"
            >
              Book a strategy call
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
