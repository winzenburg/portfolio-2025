import { ArrowLeft, ExternalLink } from "lucide-react";
import { Link } from "wouter";
import { Helmet } from "react-helmet-async";
import ResponsiveNav from "@/components/ResponsiveNav";
import WeeklyPulseSignup from "@/components/WeeklyPulseSignup";

const CANONICAL = "https://winzenburg.com/pulse/2026-12-07";
const HERO_IMAGE =
  "https://winzenburg.com/images/articles/the-agent-layer-is-becoming-the-business-layer-hero.webp";
const CENTRAL_SIGNAL = "The agent layer is now the operating layer, and governance is the product.";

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

export default function Pulse20261207() {
  return (
    <div className="min-h-screen bg-background">
      <ResponsiveNav currentPage="subscribe" />

      <Helmet>
        <title>
          Signal Over Noise: Week of December 7, 2026 | Ryan Winzenburg
        </title>
        <meta
          name="description"
          content={`${CENTRAL_SIGNAL} Five signals, three breakout videos, three on the curated watchlist.`}
        />
        <meta
          property="og:title"
          content="Signal Over Noise: Week of December 7, 2026"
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
            headline: "Signal Over Noise: Week of December 7, 2026",
            description: CENTRAL_SIGNAL,
            image: HERO_IMAGE,
            author: {
              "@type": "Person",
              name: "Ryan Winzenburg",
              url: "https://winzenburg.com",
            },
            datePublished: "2026-12-07",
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
              Week of December 7, 2026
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
              13 channels scanned · 72 uploads · 9 active · Week of Dec 7, 2026
            </p>

            <h2>This week&apos;s central signal</h2>
            <p className="text-muted-foreground leading-relaxed text-lg">
              {CENTRAL_SIGNAL}
            </p>
            <p className="text-muted-foreground leading-relaxed text-lg">
              Agents stopped being a feature you add to software and started showing up as the org chart: three founders projecting an $80M run rate out of a Slack full of bots, a chief-of-staff agent managing three specialists, a phone agent answering when the owner is closed. What separates the deployments that work from the ones that demo well is the same thing every time: a governed context layer with shared memory, review gates that come off only as trust is earned, and a record of why the agent did what it did. Build that and the agent is a business layer; skip it and you have an expensive chatbot.
            </p>

            <h2>Five signals that matter</h2>

            <div className="rounded-lg border border-border/50 bg-muted/40 px-6 py-5 mb-6 not-prose">
              <div className="flex items-center gap-3 mb-3">
                <HeatBadge level="HIGH" />
                <h3 className="text-base font-medium text-foreground leading-snug">
                  Voice agents: the stack is commoditizing, the sales motion is not
                </h3>
              </div>
              <div className="mb-4">
                <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-2">
                  Supporting
                </p>
                <ul className="space-y-1.5 text-sm">
                  <VideoLink
                    href="https://www.youtube.com/watch?v=spxFUe6mCTw"
                    title="The Voice AI Tech Stack Explained (Greg Isenberg · Dec 5)"
                  />
                  <VideoLink
                    href="https://www.youtube.com/watch?v=MOhOTv1oG6o"
                    title="4 Steps to Selling Voice Agents (Greg Isenberg · Dec 5)"
                  />
                  <VideoLink
                    href="https://www.youtube.com/watch?v=ZlUt8FD-G9I"
                    title="Upgrade Your Voice Agents with Decision Models (Greg Isenberg · Dec 6)"
                  />
                  <VideoLink
                    href="https://www.youtube.com/watch?v=vWbrjkqwXkQ"
                    title="AI News: Did AI Just Break The Entire Internet? (Matt Wolfe · Dec 4)"
                  />
                </ul>
              </div>
              <p className="text-muted-foreground leading-relaxed text-sm">
                Greg Isenberg spent the week mapping the five layers every voice product shares (models, frameworks, managed platforms, channels, vertical apps), and the strategic reading is that only the last layer still has pricing power. The tactical part is better: audit 50 local businesses at 6:30pm, build a demo number that answers as <em>their</em> business, sell after-hours coverage first because it threatens nobody&apos;s job, and charge per booked job instead of per minute. The cost curve now supports the math: Matt Wolfe&apos;s roundup reports OpenAI&apos;s standby pricing cutting idle real-time connections from 5¢ to 2¢ a minute and Gemini 4 Live answering in 0.4 seconds with multi-step tool success up from roughly 65% to 80%.
              </p>
            </div>
            <div className="rounded-lg border border-border/50 bg-muted/40 px-6 py-5 mb-6 not-prose">
              <div className="flex items-center gap-3 mb-3">
                <HeatBadge level="HIGH" />
                <h3 className="text-base font-medium text-foreground leading-snug">
                  Software margin is collapsing; distribution and proprietary workflow are the moat
                </h3>
              </div>
              <div className="mb-4">
                <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-2">
                  Supporting
                </p>
                <ul className="space-y-1.5 text-sm">
                  <VideoLink
                    href="https://www.youtube.com/watch?v=_x9hDMwHdsg"
                    title="Software Is About to Become Worthless? (My First Million · Dec 2)"
                  />
                  <VideoLink
                    href="https://www.youtube.com/watch?v=oRzpme1oMng"
                    title="The Tables Have Turned For Engineers (Lenny&apos;s Podcast · Dec 4)"
                  />
                  <VideoLink
                    href="https://www.youtube.com/watch?v=CFxQa0ObohQ"
                    title="How We Hire AI-Native Talent (Complete System) (Eric Siu · Dec 7)"
                  />
                  <VideoLink
                    href="https://www.youtube.com/watch?v=bkPkPmwCaU0"
                    title="How Smart People Use AI in 2027 (9 Insane Use Cases) (Riley Brown · Dec 2)"
                  />
                </ul>
              </div>
              <p className="text-muted-foreground leading-relaxed text-sm">
                My First Million ran the aluminum story (a metal once reserved for kings&apos; plates, then made essentially free by electrified extraction, leaving no room for artisans) and applied it directly to software: more of it than ever, zero margin on the undifferentiated kind. Simon Willison&apos;s version on Lenny&apos;s Podcast is the tactical one: the default startup moat was that shipping software is hard, that moat is gone, a new CRM meets two dozen good competitors on day one, and features get copied in weeks. Eric Siu&apos;s answer is to treat IP as perishable (outdated in three to six months) and give bots and plugins away as distribution.
              </p>
            </div>
            <div className="rounded-lg border border-border/50 bg-muted/40 px-6 py-5 mb-6 not-prose">
              <div className="flex items-center gap-3 mb-3">
                <HeatBadge level="HIGH" />
                <h3 className="text-base font-medium text-foreground leading-snug">
                  The agent org chart: three founders, shared memory, human gates
                </h3>
              </div>
              <div className="mb-4">
                <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-2">
                  Supporting
                </p>
                <ul className="space-y-1.5 text-sm">
                  <VideoLink
                    href="https://www.youtube.com/watch?v=Q15eWgy99OE"
                    title="3 Founders, $80M, and a Slack Full of AI Agents (Eric Siu · Dec 6)"
                  />
                  <VideoLink
                    href="https://www.youtube.com/watch?v=d9DXwtHdqgw"
                    title="The New ChatGPT App Is WAY More Powerful Than You Think (Riley Brown · Dec 3)"
                  />
                  <VideoLink
                    href="https://www.youtube.com/watch?v=wyM8cSv85hk"
                    title="Why AI Agents Are Turning Into Bots (Latent Space · Dec 4)"
                  />
                </ul>
              </div>
              <p className="text-muted-foreground leading-relaxed text-sm">
                The week&apos;s most concrete operating model: Eric Siu&apos;s episode profiles a company called heyyyy, about seven months after launch, whose co-founder projects an $80M annualized run rate for December (his own unaudited figure), run by three founders and a Slack full of agents: one channel per department, one thread per task, agents writing lessons into a shared memory bank, and one agent whose job is building the others. Human review gates start on and are removed only as trust is earned; revenue reportedly grew 25% while the founder was away. Sabrina Ramonov runs the same shape at solo scale, with a chief-of-staff bot managing three specialists. Latent Space supplies the unglamorous counterweight: 11,000 pull requests merged in October, under 20% of them for new features.
              </p>
            </div>
            <div className="rounded-lg border border-border/50 bg-muted/40 px-6 py-5 mb-6 not-prose">
              <div className="flex items-center gap-3 mb-3">
                <HeatBadge level="MEDIUM" />
                <h3 className="text-base font-medium text-foreground leading-snug">
                  Intent is the interface: design for agents and the humans supervising them
                </h3>
              </div>
              <div className="mb-4">
                <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-2">
                  Supporting
                </p>
                <ul className="space-y-1.5 text-sm">
                  <VideoLink
                    href="https://www.youtube.com/watch?v=bkPkPmwCaU0"
                    title="How Smart People Use AI in 2027 (9 Insane Use Cases) (Riley Brown · Dec 2)"
                  />
                  <VideoLink
                    href="https://www.youtube.com/watch?v=wyM8cSv85hk"
                    title="Why AI Agents Are Turning Into Bots (Latent Space · Dec 4)"
                  />
                  <VideoLink
                    href="https://www.youtube.com/watch?v=Xa6rrKzNTIg"
                    title="We&apos;re entering the era of generalists (Lenny&apos;s Podcast · Dec 6)"
                  />
                  <VideoLink
                    href="https://www.youtube.com/watch?v=teNenCF-q_E"
                    title="The Surprising Winners Of AI Coding (Lenny&apos;s Podcast · Dec 1)"
                  />
                </ul>
              </div>
              <p className="text-muted-foreground leading-relaxed text-sm">
                Code generation is close to solved; misunderstanding the request is where agents fail. Latent Space&apos;s fix is almost embarrassingly simple (force the agent to restate the goal in its own words before it acts), plus opt-in skills so a hundred tool descriptions do not poison the context window. Riley Brown reads that as a product opportunity: build surfaces agents can actually use, state and tools and APIs, not only screens a human clicks. The org signal agrees: forward-deployed engineer postings went from roughly 50 to about 1,500 in a year, and one startup runs without product managers because the builder sits with the customer.
              </p>
            </div>
            <div className="rounded-lg border border-border/50 bg-muted/40 px-6 py-5 mb-6 not-prose">
              <div className="flex items-center gap-3 mb-3">
                <HeatBadge level="EMERGING" />
                <h3 className="text-base font-medium text-foreground leading-snug">
                  Cheap judgment, expensive trust
                </h3>
              </div>
              <div className="mb-4">
                <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-2">
                  Supporting
                </p>
                <ul className="space-y-1.5 text-sm">
                  <VideoLink
                    href="https://www.youtube.com/watch?v=8gMvtDbgslI"
                    title="Jev Is The Secret AI Unlock Nobody Is Talking About (Eric Siu · Dec 5)"
                  />
                  <VideoLink
                    href="https://www.youtube.com/watch?v=KpqDOP3YoTo"
                    title="Inside Ode with Anthropic&apos;s $1.5B AI Services Bet (Latent Space · Dec 4)"
                  />
                  <VideoLink
                    href="https://www.youtube.com/watch?v=MnpZBhxzFss"
                    title="HUGE AI Encryption Scandal Explained (Matt Wolfe · Dec 5)"
                  />
                  <VideoLink
                    href="https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/"
                    title="NSA: Immediate Actions to Push Toward Post-Quantum (NSA advisory · Dec 2)"
                  />
                </ul>
              </div>
              <p className="text-muted-foreground leading-relaxed text-sm">
                A classifier at under a cent per decision changes what you can afford to check. Eric Siu&apos;s Jev walkthrough shows 972,186 requests and 1.59 billion tokens processed for $62.83, which makes screening, routing and pre-trade checks close to free. Ode&apos;s lesson on Latent Space is the counterweight: skip the false precision of an upfront architecture diagram and let evals steer the build. Then the encryption story showed the other side of cheap machine judgment: an unreleased Claude model produced a novel theoretical attack on structured lattices, 21 outside cryptographers found no practical impact, and the NSA still told national security systems to move to CNSA 2.0 now.
              </p>
            </div>

            <div className="my-10 border-t border-border pt-10 not-prose">
              <h2 className="text-xl font-medium text-foreground mb-2">
                Breakout videos: Worth the hour
              </h2>
              <ol className="space-y-5">
                <WatchItem
                  index="01"
                  href="https://www.youtube.com/watch?v=_x9hDMwHdsg"
                  title="My First Million, Dec 2: Software Is About to Become Worthless?"
                  detail="The aluminum story is the cleanest explanation of what AI does to software margins. Watch it before your next pricing conversation."
                />
                <WatchItem
                  index="02"
                  href="https://www.youtube.com/watch?v=Xa6rrKzNTIg"
                  title="Lenny&apos;s Podcast, Dec 6: We&apos;re entering the era of generalists"
                  detail="The forward-deployed engineer role went from about 50 postings to 1,500 in a year. Pilots as proof, and a startup with no PMs."
                />
                <WatchItem
                  index="03"
                  href="https://www.youtube.com/watch?v=Q15eWgy99OE"
                  title="Eric Siu, Dec 6: 3 Founders, $80M, and a Slack Full of AI Agents"
                  detail="Channels as departments, threads as tasks, gates that come off as trust accrues. The most copyable operating model of the week."
                />
              </ol>
            </div>

            <div className="my-10 border-t border-border pt-10 not-prose">
              <h2 className="text-xl font-medium text-foreground mb-2">
                Curated watchlist: Three to queue
              </h2>
              <ol className="space-y-5">
                <WatchItem
                  index="01"
                  href="https://www.youtube.com/watch?v=wyM8cSv85hk"
                  title="Latent Space, Dec 4: Why AI Agents Are Turning Into Bots"
                  detail="Reliability as the real product problem: VM-per-bot, context pollution, and why 11,000 merged PRs mostly were not features."
                />
                <WatchItem
                  index="02"
                  href="https://www.youtube.com/watch?v=MOhOTv1oG6o"
                  title="Greg Isenberg, Dec 5: 4 Steps to Selling Voice Agents"
                  detail="A sales playbook you can run this week: missed-call audit, demo number, after-hours wedge, per-booked-job pricing."
                />
                <WatchItem
                  index="03"
                  href="https://www.youtube.com/watch?v=KpqDOP3YoTo"
                  title="Latent Space, Dec 4: Inside Ode with Anthropic&apos;s $1.5B AI Services Bet"
                  detail="Why services may beat SaaS to enterprise AI revenue, and how evals replace the architecture diagram."
                />
              </ol>
            </div>

            <div className="mt-10 rounded-lg border border-border bg-muted/30 px-5 py-4 not-prose">
              <p className="text-sm text-muted-foreground leading-relaxed">
                <span className="font-medium text-muted-foreground">
                  Source note:
                </span>{" "}
                13 channels scanned · 72 uploads · 9 active. The Weekly AI
                Founder Pulse is a weekly synthesis of AI operator content,
                written for founders running agentic businesses. Not
                investment, legal, or tax advice.
              </p>
            </div>
          </div>

          <nav
            aria-label="Issue navigation"
            className="mt-16 border-t border-border pt-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
          >
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <Link
                href="/pulse/2026-11-23"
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
              href="/pulse/2026-12-14"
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
