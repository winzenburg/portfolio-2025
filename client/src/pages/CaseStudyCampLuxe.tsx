import type { ReactNode } from "react";
import { Link } from "wouter";
import HeroImage from "@/components/HeroImage";
import PageSeo from "@/components/PageSeo";
import { CALENDLY_URL, trackCalendlyClick } from "@/lib/calendly";

const BASE = import.meta.env.BASE_URL;

const CASE_STUDY_PATH = "/case-study/camp-luxe";
const CASE_STUDY_TITLE =
  "Camp Luxe: A Direct Booking Business for Property Managers | Ryan Winzenburg";
const CASE_STUDY_DESCRIPTION =
  "Camp Luxe helps property managers and hosts build a direct booking channel they own and pay less in platform fees. The owner's vacation rentals at camp-luxe.com are the proof of concept.";
const CASE_STUDY_OG_IMAGE = "/images/camp-luxe-for-hosts-hero-2026.webp";
const CASE_STUDY_OG_IMAGE_ALT =
  "Camp Luxe for-hosts page: a direct booking business for property managers";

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
    headline: "Camp Luxe: A Direct Booking Business for Property Managers",
    description: CASE_STUDY_DESCRIPTION,
    url: "https://winzenburg.com/case-study/camp-luxe",
    image: "https://winzenburg.com/images/camp-luxe-for-hosts-hero-2026.webp",
  },
];

const linkClass = "text-amber-700 underline-offset-4 hover:underline";
const paragraphClass = "mb-4 leading-relaxed text-muted-foreground";
const listClass = "mb-4 space-y-3 pl-6 leading-relaxed text-muted-foreground";
const leadClass = "text-foreground";

const SETUP_ITEMS: ReactNode[] = [
  "A direct booking site on your current booking engine, with a live price and calendar on every property page",
  "Property pages built for Google: photos, facts and structured data, fast on phones",
  "Local guides and event pages (game days, festivals, tournaments) that bring in search traffic",
  "Google Vacation Rentals set up through your software, where it supports it",
  "Email sign-up, Google Analytics and source tags, so you can see which channel booked",
  "A review of your pricing tool and channel settings: minimum stays, discounts, cancellation terms",
  "A monthly-stay kit: rates from local comps, Furnished Finder listings and rate sheets",
  "Guidebooks and printed cards for guests, kept within Airbnb\u2019s rules",
  "Outreach to relocation agents, insurance housing, travel nurse and corporate housing companies, drafted for your OK",
];

const MONTHLY_ITEMS: ReactNode[] = [
  "Replies to monthly-stay leads drafted within a day",
  "A pricing check",
  "One new guide or event page",
  "One email to past guests",
  "A one-page report: direct share, traffic by source, leads and bookings",
];

function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>
      {children}
    </a>
  );
}

function CaseSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mb-14">
      <h2 className="mb-6 font-serif text-4xl font-bold">{title}</h2>
      <div className="prose prose-lg max-w-none">{children}</div>
    </section>
  );
}

function OfferList({ title, items }: { title: string; items: ReactNode[] }) {
  return (
    <div className="rounded-lg border border-amber-700/40 bg-muted p-6">
      <h3 className="mb-4 font-serif text-2xl font-bold">{title}</h3>
      <ul className="list-disc space-y-3 pl-5 leading-relaxed text-muted-foreground">
        {items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

interface ShotProps {
  file: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  className?: string;
}

function Shot({ file, width, height, alt, caption, className }: ShotProps) {
  return (
    <figure className={`overflow-hidden rounded-lg border border-amber-700/40 ${className ?? ""}`}>
      <img
        loading="lazy"
        decoding="async"
        src={`${BASE}images/${file}`}
        width={width}
        height={height}
        alt={alt}
        className="h-auto w-full"
      />
      <figcaption className="bg-muted px-5 py-3 text-sm italic text-muted-foreground">
        {caption}
      </figcaption>
    </figure>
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
        ogImageAlt={CASE_STUDY_OG_IMAGE_ALT}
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
            src="/images/camp-luxe-for-hosts-hero-2026.webp"
            alt="Camp Luxe for hosts homepage hero with the headline More bookings that don't pay Airbnb 15%"
            sizes="100vw"
            className="h-full w-full object-contain"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-background/60 to-background" />
        <div className="relative z-10 mx-auto max-w-4xl px-6 pb-16 pt-24 text-center">
          <div className="mb-6 inline-block rounded-full border border-amber-500/30 bg-amber-500/15 px-4 py-2">
            <span className="text-sm font-medium tracking-wider text-amber-700">
              FOUNDER WORK · HOSPITALITY · DECEMBER 2026
            </span>
          </div>

          <h1 className="mb-4 font-serif text-5xl font-bold tracking-tight md:text-7xl">
            Camp Luxe
          </h1>
          <p className="mx-auto mb-3 max-w-2xl text-sm font-medium uppercase tracking-widest text-muted-foreground">
            A direct booking business for property managers
          </p>
          <div className="mx-auto mb-8 h-px w-12 bg-amber-600" />
          <p className="mx-auto mb-10 max-w-2xl text-xl leading-relaxed text-muted-foreground">
            Camp Luxe helps property managers and hosts build a direct booking
            channel they own and pay less in platform fees. The owner&apos;s
            vacation rentals at camp-luxe.com are the proof of concept.
          </p>

          <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={CAMP_LUXE_HOSTS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-amber-600 px-6 py-3 font-semibold text-black transition-colors hover:bg-amber-500"
            >
              View Camp Luxe for hosts
              <ExternalIcon />
            </a>
            <a
              href={CAMP_LUXE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-muted px-6 py-3 font-semibold text-foreground transition-colors hover:bg-white/15"
            >
              View the proof of concept
              <ExternalIcon />
            </a>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-4xl px-6 py-16">
        <CaseSection title="The market problem">
          <p className={paragraphClass}>
            Property managers and hosts pay a platform about 15.5% of each
            booking. Most have no booking channel they own, so every stay pays
            that fee. A read of 40 small and mid-size manager sites found most
            showed no guest reviews, and about a dozen made guests call or send
            an inquiry to book.
          </p>
        </CaseSection>

        <CaseSection title="The business built">
          <p className={paragraphClass}>
            Camp Luxe is a direct booking business for property managers and
            hosts. It builds the channel on the booking software a manager
            already uses, so more of each stay stays with the manager.{" "}
            <ExternalLink href={CAMP_LUXE_HOSTS_URL}>See Camp Luxe for hosts</ExternalLink>
          </p>
        </CaseSection>

        <section className="mb-14" aria-labelledby="camp-luxe-offer-heading">
          <h2 id="camp-luxe-offer-heading" className="mb-4 font-serif text-4xl font-bold">
            What property managers get
          </h2>
          <p className={paragraphClass}>
            This is what the service covers.
          </p>
          <div className="grid items-start gap-6 md:grid-cols-2">
            <OfferList title="Setup" items={SETUP_ITEMS} />
            <OfferList title="Every month" items={MONTHLY_ITEMS} />
          </div>
        </section>

        <CaseSection title="Proof of concept">
          <p className={paragraphClass}>
            The offer was built and tested first on the owner&apos;s vacation
            rentals, which Camp Luxe has run for 9 years.
          </p>
          <ul className={`${listClass} list-disc`}>
            <li>
              <strong className={leadClass}>Booking on every home page.</strong>{" "}
              Every property page now takes bookings with a live calendar.
            </li>
            <li>
              <strong className={leadClass}>Measurement.</strong> Analytics and
              source tracking show where each visit and inquiry comes from.
            </li>
          </ul>

          <div className="not-prose mt-8 space-y-8">
            <Shot
              file="camp-luxe-home-homes.webp"
              width={1320}
              height={1250}
              alt="Camp Luxe homepage section showing the homes with photos, ratings and links to each booking page"
              caption="The camp-luxe.com homepage sends guests straight to a home and its booking page."
            />
            <div className="grid items-start gap-8 md:grid-cols-3">
              <Shot
                file="camp-luxe-chattanooga-home.webp"
                width={1440}
                height={900}
                alt="Camp Luxe page for the midcentury home in Rossville, Georgia, with a photo gallery and guest ratings"
                caption="The Chattanooga-area home page, with photos and guest ratings."
                className="md:col-span-2"
              />
              <Shot
                file="camp-luxe-chattanooga-booking.webp"
                width={410}
                height={927}
                alt="Booking calendar embedded on the midcentury home page, with a guest selector and a Reserve button"
                caption="The embedded booking calendar for the same home."
              />
            </div>
            <div className="grid items-start gap-8 md:grid-cols-3">
              <Shot
                file="camp-luxe-tuscaloosa-home.webp"
                width={1440}
                height={900}
                alt="Camp Luxe page for the Lake Tuscaloosa A-frame with a photo gallery"
                caption="The Lake Tuscaloosa A-frame page."
                className="md:col-span-2"
              />
              <Shot
                file="camp-luxe-tuscaloosa-booking.webp"
                width={410}
                height={848}
                alt="Booking calendar embedded on the A-frame page, with a guest selector and a Reserve button"
                caption="The embedded booking calendar for the A-frame."
              />
            </div>
            <div className="grid items-start gap-8 sm:grid-cols-2">
              <Shot
                file="camp-luxe-home-guides.webp"
                width={1320}
                height={560}
                alt="Camp Luxe local guide cards for Chattanooga, Lake Tuscaloosa and Alabama game days"
                caption="Local guides for Chattanooga, Lake Tuscaloosa and Alabama game days."
                className="sm:col-span-2"
              />
              <Shot
                file="camp-luxe-mobile-home.webp"
                width={720}
                height={1558}
                alt="Camp Luxe homepage on a phone with a Check dates and book direct button"
                caption="The homepage on a phone."
                className="mx-auto max-w-xs"
              />
              <Shot
                file="camp-luxe-mobile-tuscaloosa.webp"
                width={720}
                height={1558}
                alt="Camp Luxe A-frame page on a phone showing the photo gallery"
                caption="The A-frame page on a phone."
                className="mx-auto max-w-xs"
              />
            </div>
          </div>
        </CaseSection>

        <CaseSection title="What this shows about the approach">
          <ul className={`${listClass} list-disc`}>
            <li>
              <strong className={leadClass}>Find the margin leak.</strong> Here
              it was a platform fee on every booking and a site that couldn&apos;t
              take one.
            </li>
            <li>
              <strong className={leadClass}>Then productize it.</strong> Once
              the setup worked, the same work became Camp Luxe for hosts.
            </li>
            <li>
              <strong className={leadClass}>Ship fast and measure.</strong> Most
              of the rebuild happened on a single day, December 15, 2026. AI
              agents handled research, setup and build, and the owner kept every
              decision on money, pricing and anything sent in the
              business&apos;s name.
            </li>
          </ul>
        </CaseSection>

        <CaseSection title="Getting past the customer costs">
          <p className={paragraphClass}>
            Rebuilding the site and the host offer was the fast part. The slower
            part is getting travelers and property managers to find Camp Luxe,
            believe it, and book direct. The Customer Cost Map in{" "}
            <Link
              href="/articles/the-product-got-cheap-the-customer-didnt"
              className={linkClass}
            >
              The Product Got Cheap. The Customer Didn&apos;t.
            </Link>{" "}
            sorts what a customer pays to choose a business into five costs:
            Attention, Trust, Switching, Risk and Effort. Here is how the Camp
            Luxe work lines up with each one.
          </p>
          <ul className={`${listClass} list-disc`}>
            <li>
              <strong className={leadClass}>Attention.</strong> Local guides and
              event pages, such as game days, festivals and tournaments, are
              built to bring in search traffic, so travelers can find the homes
              without starting on a booking platform.
            </li>
            <li>
              <strong className={leadClass}>Trust.</strong> Property pages show
              photos, facts and guest ratings, and a property manager weighing
              the host offer can look at camp-luxe.com, where the same setup
              runs on the owner&apos;s vacation rentals.
            </li>
            <li>
              <strong className={leadClass}>Switching.</strong> The direct
              booking site goes on the booking software a manager already uses,
              so adding a direct channel does not mean replacing their tools.
            </li>
            <li>
              <strong className={leadClass}>Risk.</strong> Booking runs on the
              manager&apos;s current booking engine, with a live price and
              calendar on every property page, and the review of pricing and
              channel settings happens before anything changes for guests.
            </li>
            <li>
              <strong className={leadClass}>Effort.</strong> Guests book on the
              property page itself. Before the rebuild, a read of manager sites
              found about a dozen that made guests call or send an inquiry to
              book.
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
