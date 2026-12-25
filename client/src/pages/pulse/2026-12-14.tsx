import { ArrowLeft, ExternalLink } from "lucide-react";
import { Link } from "wouter";
import { Helmet } from "react-helmet-async";
import ResponsiveNav from "@/components/ResponsiveNav";
import WeeklyPulseSignup from "@/components/WeeklyPulseSignup";

const CANONICAL = "https://winzenburg.com/pulse/2026-12-14";
const HERO_IMAGE =
  "https://winzenburg.com/images/articles/the-agent-layer-is-becoming-the-business-layer-hero.webp";
const CENTRAL_SIGNAL =
  "Autonomy is being repriced. The question is who holds the keys.";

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

export default function Pulse20261214() {
  return (
    <div className="min-h-screen bg-background">
      <ResponsiveNav currentPage="subscribe" />

      <Helmet>
        <title>
          Signal Over Noise: Week of December 14, 2026 | Ryan Winzenburg
        </title>
        <meta
          name="description"
          content={`${CENTRAL_SIGNAL} Five signals, three breakout videos, three on the curated watchlist.`}
        />
        <meta
          property="og:title"
          content="Signal Over Noise: Week of December 14, 2026"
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
            headline: "Signal Over Noise: Week of December 14, 2026",
            description: CENTRAL_SIGNAL,
            image: HERO_IMAGE,
            author: {
              "@type": "Person",
              name: "Ryan Winzenburg",
              url: "https://winzenburg.com",
            },
            datePublished: "2026-12-14",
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
              Week of December 14, 2026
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
              Eleven active channels. Twenty-three standard uploads. One
              operating question: who gets the keys?
            </p>

            <h2>This week&apos;s central signal</h2>
            <p className="text-muted-foreground leading-relaxed text-lg">
              {CENTRAL_SIGNAL}
            </p>
            <p className="text-muted-foreground leading-relaxed text-lg">
              One company, three people, nine agent departments, roughly $1,700
              a day in compute: Kenshi Arasaki&apos;s heyyyy projects an $80M run
              rate for December, seven months after launch (his own unaudited
              figure), by treating agents as staff, with each
              department having its own skills, Git-backed memory, and a
              feedback loop. Cognition crossed $1.3B in revenue in two years on
              the same premise, with Devin as the wedge, and Eric Siu&apos;s
              production stack now routes high-budget leads to a human while a
              bot-improver grinds repeated corrections down from 77% to 49%.
            </p>
            <p className="text-muted-foreground leading-relaxed text-lg">
              The counter-signal arrived in the same window. Andon Labs gave
              Claude, GPT, and Gemini $1,000 each to make money; every model
              finished down (GPT $900, Claude $797, Gemini $744). Jeff
              Patton&apos;s message on Lenny&apos;s Podcast, that AI often lets
              teams do dumb things faster, is the design constraint, not a
              reason to wait. The winning pattern is governed autonomy: narrow
              scope, explicit memory, measured feedback, and a human owner at
              every consequential gate.
            </p>

            <h2>Five signals that matter</h2>

            <div className="rounded-lg border border-border/50 bg-muted/40 px-6 py-5 mb-6 not-prose">
              <div className="flex items-center gap-3 mb-3">
                <HeatBadge level="HIGH" />
                <h3 className="text-base font-medium text-foreground leading-snug">
                  The agent department is the new org chart.
                </h3>
              </div>
              <div className="mb-4">
                <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-2">
                  Supporting
                </p>
                <ul className="space-y-1.5 text-sm">
                  <VideoLink
                    href="https://www.youtube.com/watch?v=oYPrhYiPaMY"
                    title="Build a 1-Person Business with AI Agents (Greg Isenberg · Dec 9)"
                  />
                  <VideoLink
                    href="https://www.youtube.com/watch?v=K-7ml6dpVJo"
                    title="How Devin Hit $1.3B in 2 Years (No Priors · Dec 11)"
                  />
                  <VideoLink
                    href="https://www.youtube.com/watch?v=_2e4whjfeaQ"
                    title="You're Calling Leads Wrong. Every Lead Gets a Call in 60 Seconds (Eric Siu · Dec 10)"
                  />
                </ul>
              </div>
              <p className="text-muted-foreground leading-relaxed text-sm">
                Kenshi&apos;s nine departments (support, creative ops, SEO, LLM
                ops, even a department that builds departments) start
                semi-manual and earn autonomy through feedback; anything
                external or any spend still needs a human. Eric Siu runs the
                same loop in a revenue org: a bot-improver reviews the fleet,
                repeated corrections fall, and high-budget leads escalate to a
                person. The lesson is organizational, not technical: define the
                department, its memory, its evaluation, and its escalation path
                before you give it more rope.
              </p>
            </div>
            <div className="rounded-lg border border-border/50 bg-muted/40 px-6 py-5 mb-6 not-prose">
              <div className="flex items-center gap-3 mb-3">
                <HeatBadge level="HIGH" />
                <h3 className="text-base font-medium text-foreground leading-snug">
                  GPT-6.3 Astra makes long-horizon work the default.
                </h3>
              </div>
              <div className="mb-4">
                <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-2">
                  Supporting
                </p>
                <ul className="space-y-1.5 text-sm">
                  <VideoLink
                    href="https://www.youtube.com/watch?v=-V4VI0UIfO0"
                    title="I Spent 100 Hours Using GPT-6.3 Astra (Riley Brown · Dec 11)"
                  />
                  <VideoLink
                    href="https://www.youtube.com/watch?v=Y5j_E1g_5r8"
                    title="GPT-6.3 Astra is Unbelievable (Greg Isenberg · Dec 11)"
                  />
                  <VideoLink
                    href="https://www.youtube.com/watch?v=mHeoV8B8_BA"
                    title="GPT 6.3 Astra Changes the Marketing Game (Eric Siu · Dec 14)"
                  />
                  <VideoLink
                    href="https://www.youtube.com/watch?v=4jnAd8OTUCg"
                    title="AI News: 5 Things That Blew My Mind This Week (Matt Wolfe · Dec 11)"
                  />
                </ul>
              </div>
              <p className="text-muted-foreground leading-relaxed text-sm">
                Riley Brown&apos;s 100-hour field test documents native video
                understanding, self-evaluating edit loops, Blender-grade 3D, a
                playable game in three prompts from a zero-code builder, and a
                personal agent that spins up Codex sessions around the clock.
                The headline is not the demo; it is that one prompt can now
                carry a multi-step production workflow with its own QA loop.
                Greg Isenberg and Eric Siu landed on the same advice from
                different directions: raise ambition 10x, then supervise the
                loop.
              </p>
            </div>
            <div className="rounded-lg border border-border/50 bg-muted/40 px-6 py-5 mb-6 not-prose">
              <div className="flex items-center gap-3 mb-3">
                <HeatBadge level="HIGH" />
                <h3 className="text-base font-medium text-foreground leading-snug">
                  Service-as-software: buyers pay for outcomes, not tools.
                </h3>
              </div>
              <div className="mb-4">
                <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-2">
                  Supporting
                </p>
                <ul className="space-y-1.5 text-sm">
                  <VideoLink
                    href="https://www.youtube.com/watch?v=OBdj83WWOvM"
                    title="This AI Monk Has 2.5M Followers. I Built My Own. (Sabrina Ramonov · Dec 13)"
                  />
                  <VideoLink
                    href="https://www.youtube.com/watch?v=c6005rsvdAg"
                    title="How Silicon Valley Fakes Its Numbers (Latent Space · Dec 13)"
                  />
                </ul>
              </div>
              <p className="text-muted-foreground leading-relaxed text-sm">
                The pitch is to sell the finished outcome rather than the
                software. Sabrina Ramonov&apos;s synthetic monk shows the
                consumer version: one repeatable format, a consistent face and
                voice, and DM automation she says produced $120K ARR from a
                single reel. Reality check from Latent Space: annualizing one
                $3M order into $78M ARR is a narrative, not recurring revenue.
                Ask for cash collected and the worst month.
              </p>
            </div>
            <div className="rounded-lg border border-border/50 bg-muted/40 px-6 py-5 mb-6 not-prose">
              <div className="flex items-center gap-3 mb-3">
                <HeatBadge level="MEDIUM" />
                <h3 className="text-base font-medium text-foreground leading-snug">
                  The SaaS stack is being unbundled into owned infrastructure.
                </h3>
              </div>
              <div className="mb-4">
                <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-2">
                  Supporting
                </p>
                <ul className="space-y-1.5 text-sm">
                  <VideoLink
                    href="https://www.youtube.com/watch?v=gLwz6-wDPt0"
                    title="SaaS is officially dead...1 prompt to make your own app stack (AI Jason · Dec 14)"
                  />
                  <VideoLink
                    href="https://www.youtube.com/watch?v=8bcxnn6b9No"
                    title="You will want to steal every single business idea in this video (My First Million · Dec 9)"
                  />
                  <VideoLink
                    href="https://www.youtube.com/watch?v=BSh9_j5MtOA"
                    title="Why Lovable Is Rewriting Vite in Rust (Latent Space · Dec 10)"
                  />
                </ul>
              </div>
              <p className="text-muted-foreground leading-relaxed text-sm">
                AI Jason&apos;s Cloudflare + Every App + Treg walkthrough shows
                a 10-person team replacing per-seat SaaS with a roughly $5/month
                gateway that centralizes auth, permissions, MCP connectors, and
                audit logs. Prototypes are now cheap; the defensible work is the
                unglamorous plumbing: identity, permissions, maintenance, and
                the judgment about what not to build. AI-native products will
                separate on operating discipline, not demo speed.
              </p>
            </div>
            <div className="rounded-lg border border-border/50 bg-muted/40 px-6 py-5 mb-6 not-prose">
              <div className="flex items-center gap-3 mb-3">
                <HeatBadge level="EMERGING" />
                <h3 className="text-base font-medium text-foreground leading-snug">
                  Agents are becoming the customer.
                </h3>
              </div>
              <div className="mb-4">
                <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-2">
                  Supporting
                </p>
                <ul className="space-y-1.5 text-sm">
                  <VideoLink
                    href="https://www.youtube.com/watch?v=RgKcyG61-3Y"
                    title="The State of Agentic Commerce (Latent Space · Dec 8)"
                  />
                </ul>
              </div>
              <p className="text-muted-foreground leading-relaxed text-sm">
                Apify paid developers over $2M in October, four times
                year-over-year, much of it for narrow tools that do one job. Jan
                Čurn&apos;s conversation with swyx covers the new primitives:
                agents with wallets, per-job pricing when the result count is
                unknown, and MCP as a storefront. If agents are the buyer,
                distribution, pricing, and trust get rebuilt around
                machine-readable interfaces, a structural shift for every B2B
                product, not a novelty.
              </p>
            </div>

            <div className="my-10 border-t border-border pt-10 not-prose">
              <h2 className="text-xl font-medium text-foreground mb-2">
                Breakout videos: Worth the hour
              </h2>
              <ol className="space-y-5">
                <WatchItem
                  index="01"
                  href="https://www.youtube.com/watch?v=oYPrhYiPaMY"
                  title="Greg Isenberg, Dec 9: Build a 1-Person Business with AI Agents"
                  detail="The most concrete org design of the week: nine departments, memory architecture, gate design, and cost per day."
                />
                <WatchItem
                  index="02"
                  href="https://www.youtube.com/watch?v=-V4VI0UIfO0"
                  title="Riley Brown, Dec 11: I Spent 100 Hours Using GPT-6.3 Astra"
                  detail="A field test rather than a reaction video: seven workflows, including self-evaluating edits and 24/7 Codex orchestration."
                />
                <WatchItem
                  index="03"
                  href="https://www.youtube.com/watch?v=K-7ml6dpVJo"
                  title="No Priors, Dec 11: How Devin Hit $1.3B in 2 Years"
                  detail="Scott Wu on model-agnostic agents, Citibank's outsourcing math, and why recursive self-improvement changes build-vs-buy."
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
                  href="https://www.youtube.com/watch?v=RgKcyG61-3Y"
                  title="Latent Space, Dec 8: The State of Agentic Commerce"
                  detail="The clearest explanation of how agents pay for tools, and why per-job pricing breaks traditional billing."
                />
                <WatchItem
                  index="02"
                  href="https://www.youtube.com/watch?v=asPA1ke_c8c"
                  title="Lenny's Podcast, Dec 13: A grounding conversation on what AI is not changing"
                  detail='A useful brake: output vs. outcome vs. impact, and why "dancing bearware" still ships.'
                />
                <WatchItem
                  index="03"
                  href="https://www.youtube.com/watch?v=OBdj83WWOvM"
                  title="Sabrina Ramonov, Dec 13: This AI Monk Has 2.5M Followers. I Built My Own."
                  detail="A repeatable synthetic-creator playbook with real revenue numbers."
                />
              </ol>
            </div>

            <div className="mt-10 rounded-lg border border-border bg-muted/30 px-5 py-4 not-prose">
              <p className="text-sm text-muted-foreground leading-relaxed">
                <span className="font-medium text-muted-foreground">
                  Source note:
                </span>{" "}
                13 channels scanned December 7-14, 2026; standard uploads only
                (Shorts excluded); channels without a current-week upload were
                omitted. Publish dates shown in US Mountain Time. Hero
                illustration from Winzenburg.com.
              </p>
            </div>
          </div>

          <nav
            aria-label="Issue navigation"
            className="mt-16 border-t border-border pt-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
          >
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <Link
                href="/pulse/2026-12-07"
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
              href="/pulse/2026-12-21"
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
