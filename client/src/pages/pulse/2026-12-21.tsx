import { ArrowLeft, ExternalLink } from "lucide-react";
import { Link } from "wouter";
import { Helmet } from "react-helmet-async";
import ResponsiveNav from "@/components/ResponsiveNav";
import WeeklyPulseSignup from "@/components/WeeklyPulseSignup";

const CANONICAL = "https://winzenburg.com/pulse/2026-12-21";
const HERO_IMAGE =
  "https://winzenburg.com/images/articles/weekly-rhythm-hero.webp";
const CENTRAL_SIGNAL =
  "The agent is becoming an employee, so the business being built is the governance harness.";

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

export default function Pulse20261221() {
  return (
    <div className="min-h-screen bg-background">
      <ResponsiveNav currentPage="subscribe" />

      <Helmet>
        <title>
          Signal Over Noise: Week of December 21, 2026 | Ryan Winzenburg
        </title>
        <meta
          name="description"
          content={`${CENTRAL_SIGNAL} Six signals and three on the curated watchlist.`}
        />
        <meta
          property="og:title"
          content="Signal Over Noise: Week of December 21, 2026"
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
            headline: "Signal Over Noise: Week of December 21, 2026",
            description: CENTRAL_SIGNAL,
            image: HERO_IMAGE,
            author: {
              "@type": "Person",
              name: "Ryan Winzenburg",
              url: "https://winzenburg.com",
            },
            datePublished: "2026-12-21",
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
              Week of December 21, 2026
            </h1>
            <figure className="mb-8">
              <Link
                href="/articles/weekly-rhythm"
                className="block overflow-hidden rounded-lg border border-border/60"
              >
                <img
                  src="/images/articles/weekly-rhythm-hero.webp"
                  alt="Illustration for the Winzenburg.com article The Weekly Rhythm: A 60-Minute Operating System That Actually Ships"
                  width={2880}
                  height={1615}
                  className="w-full h-auto"
                />
              </Link>
              <figcaption className="mt-2 text-sm text-muted-foreground">
                Illustration via winzenburg.com · The Weekly Rhythm: A 60-Minute
                Operating System That Actually Ships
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
              17 channels scanned · 32 uploads · 12 active · Week of December
              21, 2026
            </p>

            <h2>This week&apos;s central signal</h2>
            <p className="text-muted-foreground leading-relaxed text-lg">
              {CENTRAL_SIGNAL}
            </p>
            <p className="text-muted-foreground leading-relaxed text-lg">
              Across the loudest channels and the most technical ones, the same
              pattern appeared from different angles: agents now act (drive a
              computer, screen leads, edit video, hold budgets), and the value
              is shifting to what surrounds them: confidence floors, spend caps,
              permissioning, evals, retained context, and a human approving the
              consequential step. Eric Siu showed it with a costed SDR funnel,
              LangChain described it as the "harness," and Riley Brown predicted
              agents will soon hold their own payment cards. Sell the guardrails
              and the outcome; the model is table stakes.
            </p>

            <h2>Six signals that matter</h2>

            <div className="rounded-lg border border-border/50 bg-muted/40 px-6 py-5 mb-6 not-prose">
              <div className="flex items-center gap-3 mb-3">
                <HeatBadge level="HIGH" />
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  01 / GOVERNED AGENT FUNNELS
                </p>
              </div>
              <h3 className="text-base font-medium text-foreground leading-snug mb-3">
                The agent funnel got real numbers this week
              </h3>
              <p className="text-muted-foreground leading-relaxed text-sm mb-4">
                Eric Siu published the full P&amp;L of an AI SDR built with
                $84.07 in all-time tokens: 442 LinkedIn DMs screened, 41 ICP
                fits, 34 replies, 8 responses. What makes it credible is the
                governance around it: a 0.55 confidence floor that quarantines
                uncertain leads, do-not-contact and open-deal suppression, daily
                spend and send caps, state charts colored red/yellow/green,
                human approval before every send, and a weekly review of the
                misses that lifted first-pass draft approval from 22% to 35%.
              </p>
              <p className="text-muted-foreground leading-relaxed text-sm mb-4">
                <span className="font-medium text-foreground">
                  Strategic read:
                </span>{" "}
                The playbook for selling AI is no longer “the model is smart.”
                It is “here is the funnel, the guardrail, and the number.”
                Governance is now the differentiator that turns a demo into a
                procurement-ready system.
              </p>
              <div>
                <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-2">
                  Supporting
                </p>
                <ul className="space-y-1.5 text-sm">
                  <VideoLink
                    href="https://www.youtube.com/watch?v=41ZM9AXdaP0"
                    title="How We Built an AI SDR With $84 in Tokens (Full Workflow, Real Numbers) (Eric Siu · Dec 21)"
                  />
                  <VideoLink
                    href="https://www.youtube.com/watch?v=Muh5k1W-RUA"
                    title="Not Close: Why Grok Bot Is So Much Better Than You Think (Eric Siu · Dec 16)"
                  />
                  <VideoLink
                    href="https://www.youtube.com/watch?v=3yGFUhUpmTs"
                    title="21 Life-Changing Ways to Use AI Agents in 2027 (Sabrina Ramonov · Dec 18)"
                  />
                </ul>
              </div>
            </div>
            <div className="rounded-lg border border-border/50 bg-muted/40 px-6 py-5 mb-6 not-prose">
              <div className="flex items-center gap-3 mb-3">
                <HeatBadge level="HIGH" />
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  02 / COMPUTER-USE AGENTS
                </p>
              </div>
              <h3 className="text-base font-medium text-foreground leading-snug mb-3">
                Agents that drive the desktop crossed the “usable” line
              </h3>
              <p className="text-muted-foreground leading-relaxed text-sm mb-4">
                Three independent creators converged: Greg Isenberg demoed
                OpenAI’s Skydive agent with Dan Shipper driving a computer in
                real time by voice, Matt Wolfe called it the tool that changed
                how he uses his computer, and Riley Brown predicted that within
                2027 computer-use agents will act faster than humans can watch,
                graduating into “hirable” agents with their own budgets and
                payment cards.
              </p>
              <p className="text-muted-foreground leading-relaxed text-sm mb-4">
                <span className="font-medium text-foreground">
                  Strategic read:
                </span>{" "}
                The bottleneck has moved from capability to permissioning. Once
                agents hold budgets and act on the desktop, the scarce asset is
                the authority layer: who the agent acts for, what it may spend,
                and when a human must sign. Riley’s timelines are creator
                extrapolation, not measured data: the direction is credible, the
                dates are not.
              </p>
              <div>
                <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-2">
                  Supporting
                </p>
                <ul className="space-y-1.5 text-sm">
                  <VideoLink
                    href="https://www.youtube.com/watch?v=7H-_TUMqiQA"
                    title="ChatGPT Skydive is Crazy (Greg Isenberg · Dec 16)"
                  />
                  <VideoLink
                    href="https://www.youtube.com/watch?v=LMPo_oh-T1U"
                    title="ChatGPT Just Changed How I Use My Computer (Matt Wolfe · Dec 16)"
                  />
                  <VideoLink
                    href="https://www.youtube.com/watch?v=Uw8L2R6Mrbo"
                    title="AI Is About to Go Insane (6 Predictions for 2027) (Riley Brown · Dec 20)"
                  />
                </ul>
              </div>
            </div>
            <div className="rounded-lg border border-border/50 bg-muted/40 px-6 py-5 mb-6 not-prose">
              <div className="flex items-center gap-3 mb-3">
                <HeatBadge level="HIGH" />
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  03 / HARNESS ENGINEERING
                </p>
              </div>
              <h3 className="text-base font-medium text-foreground leading-snug mb-3">
                The frontier conversation is about the harness, not the model
              </h3>
              <p className="text-muted-foreground leading-relaxed text-sm mb-4">
                LangChain’s Harrison Chase told Latent Space that the LLM is a
                small part of the system: the real work is state, memory, tool
                routing, and permissions. Enterprise adoption needs cost budgets
                per agent and per user, identity and authorization for every
                tool call, and propose-then-approve flows for anything
                mission-critical. Separately, Harbor (Terminal-Bench) is being
                profiled as the emerging standard for agent evals, a gap
                LangChain admits is still hard.
              </p>
              <p className="text-muted-foreground leading-relaxed text-sm mb-4">
                <span className="font-medium text-foreground">
                  Strategic read:
                </span>{" "}
                This is the enterprise sales thesis in one sentence: the moat is
                the governance harness (evals, permissions, audit, budgets), not
                the base model. For regulated or consequential domains, a vendor
                that ships that harness first can lead with a defensible
                compliance story.
              </p>
              <div>
                <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-2">
                  Supporting
                </p>
                <ul className="space-y-1.5 text-sm">
                  <VideoLink
                    href="https://www.youtube.com/watch?v=SX1e13JPYvA"
                    title="The State of Agent Engineering: Harrison Chase &amp; Julia Schottenstein, LangChain (Latent Space · Dec 17)"
                  />
                  <VideoLink
                    href="https://www.youtube.com/watch?v=RCHv_id4yJU"
                    title="How Harbor Became the Standard for AI Agent Evals: Alex Shaw, Manifest (Latent Space · Dec 16)"
                  />
                  <VideoLink
                    href="https://www.youtube.com/watch?v=NcqrqO_AvHs"
                    title="How I Fine-Tune Open-Weight Models (My full workflow) (Ras Mic · Dec 17)"
                  />
                </ul>
              </div>
            </div>
            <div className="rounded-lg border border-border/50 bg-muted/40 px-6 py-5 mb-6 not-prose">
              <div className="flex items-center gap-3 mb-3">
                <HeatBadge level="MEDIUM" />
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  04 / AI-NATIVE PRODUCT DEVELOPMENT
                </p>
              </div>
              <h3 className="text-base font-medium text-foreground leading-snug mb-3">
                One-prompt software and “solved” UI reset the build cost
              </h3>
              <p className="text-muted-foreground leading-relaxed text-sm mb-4">
                Riley Brown edited a video with three prompts in GPT-6.3 Astra
                and the result drew 1.5M views across Instagram and TikTok; the
                agent located footage, matched a reference editing style, mixed
                audio, and self-reviewed its render. Ras Mic declared UI design
                effectively solved with a single skill, AI Jason claimed any
                software is one prompt away, and Greg Isenberg hosted Alex Finn
                on self-running AI businesses. Build cost is collapsing;
                distribution and taste are not.
              </p>
              <p className="text-muted-foreground leading-relaxed text-sm mb-4">
                <span className="font-medium text-foreground">
                  Strategic read:
                </span>{" "}
                “UI is solved” is creator shorthand for “generic UI is solved.”
                Accessibility, enterprise edge cases, and trust cues still
                separate a prototype from a product, which is exactly where a
                25-year UX leader has an unfair advantage.
              </p>
              <div>
                <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-2">
                  Supporting
                </p>
                <ul className="space-y-1.5 text-sm">
                  <VideoLink
                    href="https://www.youtube.com/watch?v=uKhoC9S5zMs"
                    title="GPT-6.3 Astra FINALLY Solved Video Editing... (Riley Brown · Dec 18)"
                  />
                  <VideoLink
                    href="https://www.youtube.com/watch?v=9Wwi9zzH5kA"
                    title="UI Design Is Solved (Ras Mic · Dec 15)"
                  />
                  <VideoLink
                    href="https://www.youtube.com/watch?v=14dHmsTnBpk"
                    title="Self-Running AI Businesses Are Here with Grok Bot (Greg Isenberg · Dec 17)"
                  />
                </ul>
              </div>
            </div>
            <div className="rounded-lg border border-border/50 bg-muted/40 px-6 py-5 mb-6 not-prose">
              <div className="flex items-center gap-3 mb-3">
                <HeatBadge level="MEDIUM" />
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  05 / SOLO BUSINESS &amp; MONETIZATION
                </p>
              </div>
              <h3 className="text-base font-medium text-foreground leading-snug mb-3">
                The one-person business is being sold as a productized system
              </h3>
              <p className="text-muted-foreground leading-relaxed text-sm mb-4">
                Monetization content dominated: Greg Isenberg’s 70-minute “Start
                a 1 Person AI Agency in 2027 ($100k/mo+)”, Sabrina Ramonov’s
                2.5-hour course on AI influencers earning $279,331 in 90 days,
                The Boring Marketer’s free 32-skill Claude marketing system
                pitched as $250K-scale work, and MFM dissecting the marketing
                strategy of a business making $2.7M per day. The money this week
                is in templates, skills, and done-with-you systems, not custom
                builds.
              </p>
              <p className="text-muted-foreground leading-relaxed text-sm mb-4">
                <span className="font-medium text-foreground">
                  Strategic read:
                </span>{" "}
                The pricing is migrating from hours to outcomes and assets:
                skills, playbooks, and agents sold as the product. Earnings
                figures are self-reported; treat them as marketing, but note the
                structural pattern: packaged systems travel better than bespoke
                services.
              </p>
              <div>
                <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-2">
                  Supporting
                </p>
                <ul className="space-y-1.5 text-sm">
                  <VideoLink
                    href="https://www.youtube.com/watch?v=-TKvXpmISKE"
                    title="Start 1 Person AI Agency in 2027 ($100k/mo+) (Greg Isenberg · Dec 14)"
                  />
                  <VideoLink
                    href="https://www.youtube.com/watch?v=62dmN0EOWwY"
                    title="How AI Influencers Make $279,331 in 90 Days (FULL Course 2.5-Hours) (Sabrina Ramonov · Dec 16)"
                  />
                  <VideoLink
                    href="https://www.youtube.com/watch?v=dgURpewDwe8"
                    title="Set Up My $250K Claude Marketing System in 21 Min (Free) (The Boring Marketer · Dec 16)"
                  />
                </ul>
              </div>
            </div>
            <div className="rounded-lg border border-border/50 bg-muted/40 px-6 py-5 mb-6 not-prose">
              <div className="flex items-center gap-3 mb-3">
                <HeatBadge level="EMERGING" />
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  06 / COUNTER-SIGNAL: DURABLE COMPANIES
                </p>
              </div>
              <h3 className="text-base font-medium text-foreground leading-snug mb-3">
                A quieter pushback: dark factories are hype, cash discipline is
                not
              </h3>
              <p className="text-muted-foreground leading-relaxed text-sm mb-4">
                Atlassian’s Mike Cannon-Brookes told Latent Space that fully
                automated “dark factories” are bullshit, arguing the durable
                advantage comes from human-plus-agent teams and compounding
                product leverage. Lenny’s episode on Google beating the
                innovator’s dilemma and Latent Space’s “How Silicon Valley Fakes
                Its Numbers” added the same caution: infrastructure-driven
                adoption can collapse as fast as it rises, and forward-projected
                AI-lab revenue is not revenue.
              </p>
              <p className="text-muted-foreground leading-relaxed text-sm mb-4">
                <span className="font-medium text-foreground">
                  Strategic read:
                </span>{" "}
                The bullish and skeptical stories are compatible: agents are
                real, but the moat sits in governed, outcome-accountable
                operations with humans at the inflection points. Build for that,
                not for headcount-free fantasy.
              </p>
              <div>
                <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-2">
                  Supporting
                </p>
                <ul className="space-y-1.5 text-sm">
                  <VideoLink
                    href="https://www.youtube.com/watch?v=5AC_gIAjrtg"
                    title="Dark Factories Are Total Bullshit: Atlassian CEO Mike Cannon-Brookes (Latent Space · Dec 18)"
                  />
                  <VideoLink
                    href="https://www.youtube.com/watch?v=fWtz2rP38vs"
                    title="How Google overcame innovators dilemma | Inside Google’s successful new AI strategy (Lenny’s Podcast · Dec 15)"
                  />
                  <VideoLink
                    href="https://www.youtube.com/watch?v=c6005rsvdAg"
                    title="⚡ How Silicon Valley Fakes Its Numbers: Jessy Huang (Latent Space · Dec 14)"
                  />
                </ul>
              </div>
            </div>

            <div className="my-10 border-t border-border pt-10 not-prose">
              <h2 className="text-xl font-medium text-foreground mb-2">
                Curated watchlist: If you only watch three
              </h2>
              <ol className="space-y-5">
                <WatchItem
                  index="01"
                  href="https://www.youtube.com/watch?v=Uw8L2R6Mrbo"
                  title="AI Is About to Go Insane (6 Predictions for 2027)"
                  detail="Riley Brown · 38 min · 300K views in ~1 day. The week’s breakout by velocity. Six 2027 predictions: single builders shipping multiplayer games, voice-driven computer use, “hirable” agents with budgets and cards, continuously running tasks, code-rendered films, editors leaving Premiere: each backed by a live demo. Watch it for the demo evidence, discount the timelines."
                />
                <WatchItem
                  index="02"
                  href="https://www.youtube.com/watch?v=41ZM9AXdaP0"
                  title="How We Built an AI SDR With $84 in Tokens"
                  detail="Eric Siu · 21 min · 442 DMs screened. The most useful operations video of the week: a complete, costed agent funnel with confidence thresholds, suppression rules, daily caps, state charts, human approval, and a weekly miss-review loop. It is a ready template for any governed automation you are designing."
                />
                <WatchItem
                  index="03"
                  href="https://www.youtube.com/watch?v=SX1e13JPYvA"
                  title="The State of Agent Engineering"
                  detail="Latent Space · 80 min · Harrison Chase &amp; Julia Schottenstein. One agent or many, how to merge them, why evals from past trajectories still fail, and what enterprises demand before production: budgets, identity, authorization, and propose-then-approve. This is the best articulation this week of governance as the product."
                />
              </ol>
            </div>

            <div className="mt-10 rounded-lg border border-border bg-muted/30 px-5 py-4 not-prose">
              <p className="text-sm text-muted-foreground leading-relaxed">
                <span className="font-medium text-muted-foreground">
                  Source note:
                </span>{" "}
                standard-upload tab for each of 17 channels, deduplicated by
                video ID, window December 14-21, 2026. Quiet this week: Marc
                Lou, Arvid Kahl, Dan Koe, Ben Tossell, Andrej Karpathy. View
                counts are snapshots at scan time. Creator earnings and
                forecasts are self-reported or speculative and not verified.
                Research commentary, not investment, legal, or tax advice. Hero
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
                href="/pulse/2026-12-14"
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
              href="/pulse/2026-12-28"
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
