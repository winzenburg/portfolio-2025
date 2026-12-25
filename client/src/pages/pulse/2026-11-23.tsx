import { ArrowLeft, ExternalLink } from "lucide-react";
import { Link } from "wouter";
import { Helmet } from "react-helmet-async";
import ResponsiveNav from "@/components/ResponsiveNav";
import WeeklyPulseSignup from "@/components/WeeklyPulseSignup";

const CANONICAL = "https://winzenburg.com/pulse/2026-11-23";
const HERO_IMAGE =
  "https://winzenburg.com/images/articles/the-agent-layer-is-becoming-the-business-layer-hero.webp";
const CENTRAL_SIGNAL = "The harness is the business. The model is a vendor.";

function VideoLink({ href, title }: { href: string; title: string }) {
  return (
    <li className="flex items-start gap-1.5">
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="text-primary hover:text-primary transition-colors flex items-start gap-1"
      >
        {title}
        <ExternalLink className="w-3 h-3 shrink-0 mt-0.5" aria-hidden="true" />
      </a>
    </li>
  );
}

function HeatBadge({ level }: { level: "HIGH" | "MEDIUM" | "EMERGING" }) {
  const styles =
    level === "HIGH"
      ? "text-destructive bg-destructive-tint border-destructive-line"
      : level === "MEDIUM"
        ? "text-primary bg-note-tint border-note-line"
        : "text-warning bg-warning-tint border-warning-line";

  return (
    <span
      className={`text-xs font-bold tracking-wider border rounded px-2 py-0.5 shrink-0 ${styles}`}
    >
      {level}
    </span>
  );
}

function WatchItem({
  index,
  href,
  title,
  detail,
}: {
  index: string;
  href: string;
  title: string;
  detail: string;
}) {
  return (
    <li className="flex items-start gap-3">
      <span className="text-muted-foreground text-sm font-mono mt-0.5 shrink-0">
        {index}
      </span>
      <div className="min-w-0">
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary hover:text-primary transition-colors text-sm leading-snug inline-flex items-start gap-1.5"
        >
          {title}
          <ExternalLink
            className="w-3.5 h-3.5 shrink-0 mt-0.5"
            aria-hidden="true"
          />
        </a>
        <p className="mt-1 text-sm text-muted-foreground leading-relaxed">
          {detail}
        </p>
      </div>
    </li>
  );
}

export default function Pulse20261123() {
  return (
    <div className="min-h-screen bg-background">
      <ResponsiveNav currentPage="subscribe" />

      <Helmet>
        <title>
          Signal Over Noise: Week of November 23, 2026 | Ryan Winzenburg
        </title>
        <meta
          name="description"
          content={`${CENTRAL_SIGNAL} Five signals, two more threads, three videos worth watching.`}
        />
        <meta
          property="og:title"
          content="Signal Over Noise: Week of November 23, 2026"
        />
        <meta property="og:description" content={CENTRAL_SIGNAL} />
        <meta property="og:url" content={CANONICAL} />
        <meta property="og:image" content={HERO_IMAGE} />
        <meta property="og:type" content="article" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:image" content={HERO_IMAGE} />
        <link rel="canonical" href={CANONICAL} />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: "Signal Over Noise: Week of November 23, 2026",
            description: CENTRAL_SIGNAL,
            image: HERO_IMAGE,
            author: {
              "@type": "Person",
              name: "Ryan Winzenburg",
              url: "https://winzenburg.com",
            },
            datePublished: "2026-11-29",
            url: CANONICAL,
          })}
        </script>
      </Helmet>

      <article className="pt-10 pb-20 md:pt-14">
        <div className="container mx-auto px-6 max-w-3xl">
          <Link
            href="/subscribe"
            className="inline-flex items-center gap-2 text-primary hover:text-primary transition-colors mb-10 text-sm"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Back to Pulse archive
          </Link>

          <header className="mb-12 border-b border-border pb-10">
            <p className="text-sm font-medium tracking-widest text-primary uppercase mb-4">
              Signal Over Noise
            </p>
            <h1 className="text-3xl md:text-4xl font-medium text-foreground leading-tight mb-5">
              Week of November 23, 2026
            </h1>
            <figure className="mb-8">
              <Link
                href="/articles/the-agent-layer-is-becoming-the-business-layer"
                className="block overflow-hidden rounded-lg border border-border/60"
              >
                <img
                  src="/images/articles/the-agent-layer-is-becoming-the-business-layer-hero.webp"
                  alt="Illustration for the Winzenburg.com article The Agent Layer Is Becoming the Business Layer"
                  width={2880}
                  height={1615}
                  className="w-full h-auto"
                />
              </Link>
              <figcaption className="mt-2 text-sm text-muted-foreground">
                Illustration via winzenburg.com · The Agent Layer Is Becoming
                the Business Layer
              </figcaption>
            </figure>
            <div className="rounded-lg border border-border/60 bg-muted/60 px-5 py-4">
              <p className="text-sm font-medium text-muted-foreground mb-1">
                Central signal
              </p>
              <p className="text-base text-foreground leading-relaxed">
                {CENTRAL_SIGNAL}
              </p>
            </div>
          </header>

          <div className="prose prose-lg max-w-none [&_p]:mb-6 [&_p:last-child]:mb-0 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-foreground [&_h2]:mt-12 [&_h2]:mb-5 [&_h3]:text-xl [&_h3]:font-semibold [&_h3]:text-foreground [&_h3]:mt-8 [&_h3]:mb-4 [&_ul]:my-5 [&_li]:my-2 [&_li]:text-muted-foreground">
            <p className="text-muted-foreground leading-relaxed text-lg">
              Ten channels published this week. Three went quiet. The loudest ones agree on something
              uncomfortable: the model is no longer the product. The harness around it is.
            </p>
            <p className="text-muted-foreground leading-relaxed text-lg">
              13 channels scanned · 10 active · 73 videos · Nov 16 to 23, 2026
            </p>

            <h2>This week&apos;s central signal</h2>
            <p className="text-muted-foreground leading-relaxed text-lg">
              The harness is the business. The model is a vendor.
            </p>
            <p className="text-muted-foreground leading-relaxed text-lg">
              Three unrelated conversations this week described the same architecture. Gamma&apos;s
              chief product officer walked through a single finished presentation that consumes
              roughly twenty models and two hundred calls. Linear&apos;s COO described a product where
              agents now create just under half of the issues in its paid workspaces. Single
              Grain&apos;s CEO ran 450,000 AI decisions for thirty dollars by sending classification
              work to a cheap model and reserving the expensive ones for prose.
            </p>
            <p className="text-muted-foreground leading-relaxed text-lg">
              None of them were talking about model quality. All three were describing the layer that
              decides which model to call, with what context, under what review, at what price. That
              layer is where the product lives now, and where the margin is.
            </p>
            <p className="text-muted-foreground leading-relaxed text-lg">
              &quot;If your product is mostly a database an agent writes to, why would a human open the
              app?&quot;
            </p>
            <p className="text-muted-foreground leading-relaxed text-lg">
              The question Linear had to answer this year. Latent Space, Nov 19.
            </p>

            <h2>Five signals that matter</h2>

            <div className="rounded-lg border border-border/50 bg-muted/40 px-6 py-5 mb-6 not-prose">
              <div className="flex items-center gap-3 mb-3">
                <HeatBadge level="HIGH" />
                <h3 className="text-base font-medium text-foreground leading-snug">
                  The agent harness is the product
                </h3>
              </div>
              <div className="mb-4">
                <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-2">
                  Supporting
                </p>
                <ul className="space-y-1.5 text-sm">
                  <VideoLink
                    href="https://www.youtube.com/watch?v=LrJ4RYRQSpk"
                    title="Greg Isenberg: How to design an agent harness (Nov 22)"
                  />
                  <VideoLink
                    href="https://www.youtube.com/watch?v=7N1AE5Y87GU"
                    title="Riley Brown: How I Actually Use Claude Artifacts (Nov 18)"
                  />
                </ul>
              </div>
              <p className="text-muted-foreground leading-relaxed text-sm">
                Gamma rebuilt its presentation product as a creative agent and now runs about twenty
                models and two hundred calls behind one finished deck. The defensible asset is the
                orchestration graph, the taste layer that rejects AI smell, and the eval harness that
                lets them test a new model within the hour. If you build on frontier APIs, that graph is
                the difference between a wrapper and a company.
              </p>
            </div>

            <div className="rounded-lg border border-border/50 bg-muted/40 px-6 py-5 mb-6 not-prose">
              <div className="flex items-center gap-3 mb-3">
                <HeatBadge level="HIGH" />
                <h3 className="text-base font-medium text-foreground leading-snug">
                  Route decisions, not documents
                </h3>
              </div>
              <div className="mb-4">
                <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-2">
                  Supporting
                </p>
                <ul className="space-y-1.5 text-sm">
                  <VideoLink
                    href="https://www.youtube.com/watch?v=kOnJv-IjOaQ"
                    title="Eric Siu: We Spent $30 on 760M Tokens of AI Decisions (Nov 22)"
                  />
                  <VideoLink
                    href="https://www.youtube.com/watch?v=K2UEMxBTu9M"
                    title="Riley Brown: Open Source AI Is Dangerously Close to Claude (Nov 21)"
                  />
                </ul>
              </div>
              <p className="text-muted-foreground leading-relaxed text-sm">
                Single Grain processed 760 million tokens across 450,000 requests for thirty dollars by
                treating a classifier as the decision layer and reserving frontier models for generative
                work. Riley Brown&apos;s accidental $12,000 API month is the other end of the same
                lesson. Cost architecture is now a routing decision you make in the design, not a
                discount you negotiate afterward.
              </p>
            </div>

            <div className="rounded-lg border border-border/50 bg-muted/40 px-6 py-5 mb-6 not-prose">
              <div className="flex items-center gap-3 mb-3">
                <HeatBadge level="HIGH" />
                <h3 className="text-base font-medium text-foreground leading-snug">
                  Governance is the operating system
                </h3>
              </div>
              <div className="mb-4">
                <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-2">
                  Supporting
                </p>
                <ul className="space-y-1.5 text-sm">
                  <VideoLink
                    href="https://www.youtube.com/watch?v=8XokROK2qic"
                    title="Eric Siu: We Run a Daily Performance Review. A Bot Grades It. (Nov 23)"
                  />
                  <VideoLink
                    href="https://www.youtube.com/watch?v=WuizdQMwm9k"
                    title="How to Hand Off an AI Bot (Nov 22)"
                  />
                  <VideoLink
                    href="https://www.youtube.com/watch?v=of5navTQB04"
                    title="How To Build an AI-Native Company (Nov 16)"
                  />
                </ul>
              </div>
              <p className="text-muted-foreground leading-relaxed text-sm">
                Eric Siu&apos;s team runs a daily standup where a classifier grades every answer
                high-leverage, incremental, or unacceptable. His own conclusion is that the bot was the
                easy part: managers had to define success before anything could be graded. The failure
                modes he documents are all governance failures, from undocumented handoff to the same
                correction made twice.
              </p>
            </div>

            <div className="rounded-lg border border-border/50 bg-muted/40 px-6 py-5 mb-6 not-prose">
              <div className="flex items-center gap-3 mb-3">
                <HeatBadge level="HIGH" />
                <h3 className="text-base font-medium text-foreground leading-snug">
                  Agents are becoming the primary user
                </h3>
              </div>
              <div className="mb-4">
                <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-2">
                  Supporting
                </p>
                <ul className="space-y-1.5 text-sm">
                  <VideoLink
                    href="https://www.youtube.com/watch?v=x0VSm6IjcDQ"
                    title="Latent Space: Scaling Linear&apos;s GTM to $100M+ ARR (Nov 19)"
                  />
                  <VideoLink
                    href="https://www.youtube.com/watch?v=wX8nDtGIfYA"
                    title="Anthropic: Know Before You IPO (Nov 18)"
                  />
                </ul>
              </div>
              <p className="text-muted-foreground leading-relaxed text-sm">
                Agents now create just under half of the issues in Linear&apos;s paid workspaces, by Linear&apos;s own count,
                which forced the company to ask why a human opens the app at all. Products designed
                around human clicks need a machine-facing surface, whether that is MCP, machine-readable
                state, or an API an agent can reason over. Anthropic&apos;s $17B quarter and IPO
                roadshow is the capital marker on the same shift.
              </p>
            </div>

            <div className="rounded-lg border border-border/50 bg-muted/40 px-6 py-5 mb-10 not-prose">
              <div className="flex items-center gap-3 mb-3">
                <HeatBadge level="HIGH" />
                <h3 className="text-base font-medium text-foreground leading-snug">
                  The post-SaaS operator
                </h3>
              </div>
              <div className="mb-4">
                <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-2">
                  Supporting
                </p>
                <ul className="space-y-1.5 text-sm">
                  <VideoLink
                    href="https://www.youtube.com/watch?v=fmQGPt2WZlA"
                    title="My First Million: Is SaaS out? (Nov 16)"
                  />
                  <VideoLink
                    href="https://www.youtube.com/watch?v=TXzJ4pGW59o"
                    title="Greg Isenberg: SaaS is Over? (Nov 23)"
                  />
                  <VideoLink
                    href="https://www.youtube.com/watch?v=6g6cHbZNk2U"
                    title="Marc Lou: I launched my 43rd startup in Dubai (Nov 19)"
                  />
                </ul>
              </div>
              <p className="text-muted-foreground leading-relaxed text-sm">
                Two of the largest business channels independently ran the SaaS-is-out thesis in the
                same week, and both landed on distribution and proprietary data beating software
                margins. The operators who are actually shipping went narrower and faster instead: Marc
                Lou&apos;s forty-third startup at $3K MRR, a $37K/month faceless channel, a $40K/month
                business built entirely for influencers.
              </p>
            </div>

            <h2>Two more threads</h2>

            <div className="rounded-lg border border-border/50 bg-muted/40 px-6 py-5 mb-6 not-prose">
              <div className="flex items-center gap-3 mb-3">
                <HeatBadge level="MEDIUM" />
                <h3 className="text-base font-medium text-foreground leading-snug">
                  Taste is the scarce input
                </h3>
              </div>
              <div className="mb-4">
                <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-2">
                  Supporting
                </p>
                <ul className="space-y-1.5 text-sm">
                  <VideoLink
                    href="https://www.youtube.com/watch?v=hRtmV1mCBSE"
                    title="Lenny&apos;s Podcast: Why everyone becoming a builder isn&apos;t working (Nov 22)"
                  />
                </ul>
              </div>
              <p className="text-muted-foreground leading-relaxed text-sm">
                Atlassian&apos;s head of AI argues the everyone-a-builder thesis breaks because the
                constraint moved from execution to judgment, and says the company is hiring more
                juniors, not fewer. Gamma&apos;s claim that taste beats evals in creative work is the
                same idea seen from the product side.
              </p>
            </div>

            <div className="rounded-lg border border-border/50 bg-muted/40 px-6 py-5 mb-10 not-prose">
              <div className="flex items-center gap-3 mb-3">
                <HeatBadge level="EMERGING" />
                <h3 className="text-base font-medium text-foreground leading-snug">
                  Physical bottlenecks reprice the stack
                </h3>
              </div>
              <div className="mb-4">
                <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-2">
                  Supporting
                </p>
                <ul className="space-y-1.5 text-sm">
                  <VideoLink
                    href="https://www.youtube.com/watch?v=_wLzJINt9iQ"
                    title="No Priors: Superintelligence Needs the Physical World (Nov 19)"
                  />
                </ul>
              </div>
              <p className="text-muted-foreground leading-relaxed text-sm">
                Bob McGrew argues hard takeoff is wrong because GPUs, compute, wet labs, and factories
                are the real constraints, and his company is selling AI into American manufacturing
                alongside Anduril. Watch defense-adjacent manufacturing as the place where that
                constraint turns into procurement.
              </p>
            </div>

            <div className="my-10 border-t border-border pt-10 not-prose">
              <h2 className="text-xl font-medium text-foreground mb-2">
                Breakout videos worth watching
              </h2>
              <ol className="space-y-5">
                <WatchItem
                  index="01"
                  href="https://www.youtube.com/watch?v=LrJ4RYRQSpk"
                  title="Greg Isenberg x Jon Noronha, Gamma, Nov 22: How to design an agent harness"
                  detail="The most concrete public teardown of what a production agent costs to run and where the defensible layer sits. Worth the hour if you are pricing or architecting an agent product this quarter. 10K views in under 24 hours."
                />
                <WatchItem
                  index="02"
                  href="https://www.youtube.com/watch?v=x0VSm6IjcDQ"
                  title="Latent Space x Cristina Cordova, Nov 19: Scaling Linear&apos;s GTM to $100M+ ARR"
                  detail="The sharpest single data point of the week: agents create just under half of the issues in Linear&apos;s paid workspaces. A COO explaining how go-to-market changes when the user is software, and why they never hired an SDR."
                />
                <WatchItem
                  index="03"
                  href="https://www.youtube.com/watch?v=-oA6oLxWpJg"
                  title="Matt Wolfe, Nov 18: Insane AI Breakthroughs Nobody Is Talking About"
                  detail="Highest reach in the cohort, 232K views. Twelve demos that missed the news cycle, from silent-speech glasses to interactive world models and robots learning at human speed, with honest notes on where each one still breaks."
                />
              </ol>
            </div>

            <div className="my-10 border-t border-border pt-10 not-prose">
              <h2 className="text-xl font-medium text-foreground mb-2">
                Curated watchlist
              </h2>
              <ol className="space-y-5">
                <li className="flex items-start gap-3">
                  <span className="text-muted-foreground text-sm font-mono mt-0.5 shrink-0">
                    01
                  </span>
                  <div className="min-w-0">
                    <p className="text-foreground text-sm leading-snug font-medium">
                      Anthropic&apos;s IPO price range
                    </p>
                    <p className="mt-1 text-sm text-muted-foreground leading-relaxed">
                      The S-1 opens with $17B in quarterly revenue. The line that matters is what it cost in compute for free users and training, because that number reprices every AI business built on the assumption of eventual margin.
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-muted-foreground text-sm font-mono mt-0.5 shrink-0">
                    02
                  </span>
                  <div className="min-w-0">
                    <p className="text-foreground text-sm leading-snug font-medium">
                      Inference pricing
                    </p>
                    <p className="mt-1 text-sm text-muted-foreground leading-relaxed">
                      Gemini 4 Neon arrives at roughly half the price of Claude while open models close in at about a thirtieth of the cost. Any per-seat or per-call pricing you hold today has about a two-quarter shelf life.
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-muted-foreground text-sm font-mono mt-0.5 shrink-0">
                    03
                  </span>
                  <div className="min-w-0">
                    <p className="text-foreground text-sm leading-snug font-medium">
                      SaaS-is-dead versus net revenue retention
                    </p>
                    <p className="mt-1 text-sm text-muted-foreground leading-relaxed">
                      Two flagship shows ran the thesis in one week. The tell is not the discourse, it is whether SMB SaaS NRR actually moves over the next two earnings cycles.
                    </p>
                  </div>
                </li>
              </ol>
            </div>

            <div className="mt-10 rounded-lg border border-border bg-muted/30 px-5 py-4 not-prose">
              <p className="text-sm text-muted-foreground leading-relaxed">
                <span className="font-medium text-muted-foreground">
                  Source note:
                </span>{" "}
                73 videos across 10 active channels between Nov 16 and Nov 23.
                13 YouTube channels scanned for uploads between November 16 and
                23, 2026. Ten published in the window; AI Jason, Arvid Kahl, and
                Dan Koe had no new uploads and are omitted. Analysis is our
                assessment, not a claim by the creators. The Weekly AI Founder
                Pulse is a weekly synthesis of AI operator content, written for
                founders running agentic businesses. Not investment, legal, or
                tax advice.
              </p>
            </div>
          </div>

          <nav
            aria-label="Issue navigation"
            className="mt-16 border-t border-border pt-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
          >
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <Link
                href="/pulse/2026-11-16"
                className="inline-flex items-center gap-2 text-sm text-primary hover:text-primary transition-colors"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                Previous issue
              </Link>
              <Link
                href="/subscribe"
                className="inline-flex items-center gap-2 text-sm text-primary hover:text-primary transition-colors"
              >
                All past issues
              </Link>
            </div>
            <Link
              href="/pulse/2026-12-07"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-muted-foreground transition-colors"
            >
              Next issue →
            </Link>
          </nav>
        </div>
      </article>

      <div className="container mx-auto px-6 max-w-3xl pb-20">
        <WeeklyPulseSignup />
      </div>
    </div>
  );
}
