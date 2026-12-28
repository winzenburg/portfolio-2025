import { ArrowLeft, ExternalLink } from "lucide-react";
import { Link } from "wouter";
import { Helmet } from "react-helmet-async";
import ResponsiveNav from "@/components/ResponsiveNav";
import WeeklyPulseSignup from "@/components/WeeklyPulseSignup";

const CANONICAL = "https://winzenburg.com/pulse/2026-12-28";
const HERO_IMAGE =
  "https://winzenburg.com/images/pulse/2026-12-28-hero.jpg";
const CENTRAL_SIGNAL =
  "The bottleneck moved from building to proving.";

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

export default function Pulse20261228() {
  return (
    <div className="min-h-screen bg-background">
      <ResponsiveNav currentPage="subscribe" />

      <Helmet>
        <title>
          Signal Over Noise: Week of December 28, 2026 | Ryan Winzenburg
        </title>
        <meta
          name="description"
          content={`${CENTRAL_SIGNAL} Five signals and three on the curated watchlist.`}
        />
        <meta
          property="og:title"
          content="Signal Over Noise: Week of December 28, 2026"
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
            headline: "Signal Over Noise: Week of December 28, 2026",
            description: CENTRAL_SIGNAL,
            image: HERO_IMAGE,
            author: {
              "@type": "Person",
              name: "Ryan Winzenburg",
              url: "https://winzenburg.com",
            },
            datePublished: "2026-12-28",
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
              Week of December 28, 2026
            </h1>
            <figure className="mb-8">
              <img
                src="/images/pulse/2026-12-28-hero.jpg"
                alt="Illustration for Signal Over Noise, Week of December 28, 2026: figures in long coats checking finished machines along a cream path"
                width={1280}
                height={720}
                className="w-full h-auto rounded-lg border border-border/60"
              />
              <figcaption className="mt-2 text-sm text-muted-foreground">
                Illustration for Signal Over Noise · Week of December 28, 2026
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
              17 channels scanned · 54 unique uploads · 12 posted · Week of December
              28, 2026
            </p>

            <h2>This week&apos;s central signal</h2>
            <p className="text-muted-foreground leading-relaxed text-lg">
              {CENTRAL_SIGNAL}
            </p>
            <p className="text-muted-foreground leading-relaxed text-lg">
              The week Opus 5.6 shipped, the sharpest conversations were not about capability. Greptile&apos;s CEO called validation the primary bottleneck in software; Ras Mic replaced his own code review with a scored gate; Jensen Huang described Nvidia&apos;s answer to export-control risk as renting chips instead of selling them. When models can do the work, buyers pay for permission, proof and the record of what happened. That is the operating-design layer, and most teams still have not staffed it.
            </p>

            <h2>Five signals that matter</h2>

            <div className="rounded-lg border border-border/50 bg-muted/40 px-6 py-5 mb-6 not-prose">
              <div className="flex items-center gap-3 mb-3">
                <HeatBadge level="HIGH" />
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  01 / VERIFICATION
                </p>
              </div>
              <h3 className="text-base font-medium text-foreground leading-snug mb-3">
                Verification loops are replacing human code review
              </h3>
              <p className="text-muted-foreground leading-relaxed text-sm mb-4">
                Ras Mic says he stopped reading AI-written code and replaced the habit with a verification loop: 1,026 PRs and 1.9M lines changed in a year, gated by a 5/5 AI review score. Greptile&apos;s CEO told Latent Space that validation is now the primary bottleneck in software delivery, and Goodfire&apos;s CTO showed that activation probes can flag models cheating at roughly 1.2% of inference cost.
              </p>
              <p className="text-muted-foreground leading-relaxed text-sm mb-4">
                <span className="font-medium text-foreground">
                  Strategic read:
                </span>{" "}
                Build the gate before you scale the agent. If the output touches real capital, a customer promise or a regulatory filing, the check has to be deterministic and independent of the agent being checked. “A person will look at it” is a queue, not a control.
              </p>
              <div>
                <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-2">
                  Supporting
                </p>
                <ul className="space-y-1.5 text-sm">
                  <VideoLink href="https://www.youtube.com/watch?v=__04AcpyskA" title="Ras Mic, Dec 22" />
                  <VideoLink href="https://www.youtube.com/watch?v=-qR0XiuQCDo" title="Latent Space / Greptile, Dec 24" />
                  <VideoLink href="https://www.youtube.com/watch?v=ftEec0Ein6E" title="Latent Space / Goodfire, Dec 26" />
                </ul>
              </div>
            </div>

            <div className="rounded-lg border border-border/50 bg-muted/40 px-6 py-5 mb-6 not-prose">
              <div className="flex items-center gap-3 mb-3">
                <HeatBadge level="HIGH" />
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  02 / OPUS 5.6
                </p>
              </div>
              <h3 className="text-base font-medium text-foreground leading-snug mb-3">
                Opus 5.6 is collapsing the single-purpose tool
              </h3>
              <p className="text-muted-foreground leading-relaxed text-sm mb-4">
                Claude Opus 5.6 and Sonnet 5.6 landed Dec 21, and with them Claude 3D Builds: exact-measurement parts, stress simulation and print-ready plans generated inside Claude Code (one demo tower: 61 floors, 1,489 rooms). Riley Brown reports Opus 5.6 cut an entire video in one prompt. Matt Wolfe found Opus wins on 3D and motion, but took 54 minutes on a video edit that GPT-6.3 Astra finished in under 13.
              </p>
              <p className="text-muted-foreground leading-relaxed text-sm mb-4">
                <span className="font-medium text-foreground">
                  Strategic read:
                </span>{" "}
                Stop model-hopping every three weeks; codify your workflows as portable skills and route each task by speed versus quality. The same demos show the governance gap: Riley&apos;s edit relied on Claude Code&apos;s “bypass permissions” setting, which hands an agent your whole filesystem.
              </p>
              <div>
                <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-2">
                  Supporting
                </p>
                <ul className="space-y-1.5 text-sm">
                  <VideoLink href="https://www.youtube.com/watch?v=3EYJ62rmzP8" title="Riley Brown, Dec 22 · 187k views" />
                  <VideoLink href="https://www.youtube.com/watch?v=JZEhiOPv0Fs" title="Matt Wolfe, Dec 22 · 163k views" />
                  <VideoLink href="https://www.youtube.com/watch?v=Y3W1Es5xiMo" title="Greg Isenberg, Dec 27 · 108k views" />
                </ul>
              </div>
            </div>

            <div className="rounded-lg border border-border/50 bg-muted/40 px-6 py-5 mb-6 not-prose">
              <div className="flex items-center gap-3 mb-3">
                <HeatBadge level="MEDIUM" />
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  03 / TRUST
                </p>
              </div>
              <h3 className="text-base font-medium text-foreground leading-snug mb-3">
                Trust is becoming the thing buyers pay for
              </h3>
              <p className="text-muted-foreground leading-relaxed text-sm mb-4">
                Jensen Huang&apos;s No Priors episode drew 412k views in six days on a governance argument: open-model swarms for cyber defense, leasing rather than selling chips in restricted markets, and a formal governance layer inside Nvidia. Eric Siu runs his marketing on Opus 5.6 with one rule: agents work, humans approve. Boring Marketer&apos;s Dec 27 episode reminds you why: Italy fined Deghi €2M over a countdown timer that reset every 24 hours.
              </p>
              <p className="text-muted-foreground leading-relaxed text-sm mb-4">
                <span className="font-medium text-foreground">
                  Strategic read:
                </span>{" "}
                In regulated markets, the sellable unit is not autonomy. It is a bounded agent with an audit trail, a named escalation path and an honest status readout. Leasing as control, in Jensen&apos;s framing, is the infrastructure version of the same idea: keep the ownership, keep the record, earn the recurring revenue.
              </p>
              <div>
                <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-2">
                  Supporting
                </p>
                <ul className="space-y-1.5 text-sm">
                  <VideoLink href="https://www.youtube.com/watch?v=RW2ExRs1U3o" title="No Priors / Jensen Huang, Dec 22" />
                  <VideoLink href="https://www.youtube.com/watch?v=hPaRxxhRrl0" title="Leveling Up, Opus 5.6 runs marketing, Dec 23" />
                  <VideoLink href="https://www.youtube.com/watch?v=817HBj-dAcc" title="Boring Marketer, Dec 27" />
                </ul>
              </div>
            </div>

            <div className="rounded-lg border border-border/50 bg-muted/40 px-6 py-5 mb-6 not-prose">
              <div className="flex items-center gap-3 mb-3">
                <HeatBadge level="MEDIUM" />
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  04 / GITHUB
                </p>
              </div>
              <h3 className="text-base font-medium text-foreground leading-snug mb-3">
                GitHub is the new app store, and wrappers are the business
              </h3>
              <p className="text-muted-foreground leading-relaxed text-sm mb-4">
                Greg Isenberg&apos;s framing: in twelve months GitHub shifted from an engineer&apos;s tool to a skills store that non-technical founders paste into Claude Code; Louise de Sadeleer&apos;s 14 repos and ~1,100 stars turned into hosting and consulting leads. AI Jason priced the pattern: an OpenSEO wrapper at $499 setup plus $199/mo, self-hosted Dify at $1,500 plus $250/mo for compliance-sensitive buyers. Eric Siu gives away skills as lead magnets and has 82 paying users.
              </p>
              <p className="text-muted-foreground leading-relaxed text-sm mb-4">
                <span className="font-medium text-foreground">
                  Strategic read:
                </span>{" "}
                Free artifact, paid system: the repo is distribution, the revenue is setup, governance and retainers. Vet whatever you install, because Snyk found more than a third of 4,000 scanned agent skills flawed and 12 malicious. Open-source trust is not a substitute for a review gate.
              </p>
              <div>
                <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-2">
                  Supporting
                </p>
                <ul className="space-y-1.5 text-sm">
                  <VideoLink href="https://www.youtube.com/watch?v=JUw0z5xuh14" title="Greg Isenberg, GitHub app store, Dec 21" />
                  <VideoLink href="https://www.youtube.com/watch?v=s5Y-9NBg8Ac" title="AI Jason, 6 free repos, Dec 27" />
                  <VideoLink href="https://www.youtube.com/watch?v=BQ_ThniC3Uo" title="Leveling Up, 9 marketing bets for 2027, Dec 27" />
                </ul>
              </div>
            </div>

            <div className="rounded-lg border border-border/50 bg-muted/40 px-6 py-5 mb-6 not-prose">
              <div className="flex items-center gap-3 mb-3">
                <HeatBadge level="MEDIUM" />
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  05 / SOLO OPERATORS
                </p>
              </div>
              <h3 className="text-base font-medium text-foreground leading-snug mb-3">
                The solo founder&apos;s moat is still human
              </h3>
              <p className="text-muted-foreground leading-relaxed text-sm mb-4">
                Eric Siu&apos;s latest hires are “forward-deployed marketers” who spend 30 to 40% of their time with customers and the rest building the systems that run execution; his best client channel is a pitch-free dinner, not a cold DM. Sabrina Ramonov ranks teaching basic AI use as the simplest 2027 online business, ahead of agencies and SaaS. My First Million adds a quiet warning: unoptimized websites lose buyers to AI agents shopping on their behalf.
              </p>
              <p className="text-muted-foreground leading-relaxed text-sm mb-4">
                <span className="font-medium text-foreground">
                  Strategic read:
                </span>{" "}
                Automate delivery, not relationships. The durable one-person business pairs a human acquisition loop (dinners, referrals, advising) with an agent-run fulfillment loop that has written quality checks. AI compresses the fulfillment cost, so trust is the scarce input again.
              </p>
              <div>
                <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-2">
                  Supporting
                </p>
                <ul className="space-y-1.5 text-sm">
                  <VideoLink href="https://www.youtube.com/watch?v=OLIcJDcBjqE" title="Leveling Up, We No Longer Hire Specialists, Dec 28" />
                  <VideoLink href="https://www.youtube.com/watch?v=w4v-tLDBtGM" title="Leveling Up, where to get clients, Dec 27" />
                  <VideoLink href="https://www.youtube.com/watch?v=Z_I86tD2pYE" title="Sabrina Ramonov, Dec 27" />
                  <VideoLink href="https://www.youtube.com/watch?v=YdjjKdAgkpk" title="My First Million, Dec 23" />
                </ul>
              </div>
            </div>

            <div className="rounded-lg border border-border/50 bg-muted/40 px-6 py-5 mb-6 not-prose">
              <div className="flex items-center gap-3 mb-3">
                <HeatBadge level="EMERGING" />
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  ALSO ON THE RADAR
                </p>
              </div>
              <h3 className="text-base font-medium text-foreground leading-snug mb-3">
                AI-native product UX is splitting from software UX
              </h3>
              <p className="text-muted-foreground leading-relaxed text-sm mb-4">
                Lenny&apos;s episode with Suno&apos;s CPO Jack Brody describes dual outputs per prompt as a preference flywheel, a PM-to-engineer ratio of 1:8 to 10, and design staying small and centralized while engineering output multiplies. The implication: ship more raw material per interaction, curate it with human taste, and learn from what people choose to keep.
              </p>
              <div>
                <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-2">
                  Supporting
                </p>
                <ul className="space-y-1.5 text-sm">
                  <VideoLink href="https://www.youtube.com/watch?v=jYb8SDka3aw" title="Lenny&apos;s Podcast with Suno&apos;s Jack Brody, Dec 22" />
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
                  href="https://www.youtube.com/watch?v=RW2ExRs1U3o"
                  title="A Conversation with Jensen Huang: Rebuilding Trust Through Action"
                  detail="No Priors · Dec 22 · 412k views · 6 days. The clearest statement of where defense and compute buyers will put money in 2027: open-model security, controlled distribution through leasing, and governance treated as product. Watch it for how to talk about trust with buyers who carry real liability."
                />
                <WatchItem
                  index="02"
                  href="https://www.youtube.com/watch?v=3EYJ62rmzP8"
                  title="Claude Opus 5.6 Edited This Video"
                  detail="Riley Brown · Dec 22 · 187k views. The best full-system agent demo of the week, and the exact place your permission model has to sit. Use it to pressure-test your own sandboxing, approval gates and file access before a buyer asks."
                />
                <WatchItem
                  index="03"
                  href="https://www.youtube.com/watch?v=__04AcpyskA"
                  title="I stopped reading AI code... (Build this verification loop)"
                  detail="Ras Mic · Dec 22 · 20k views. The most practical walkthrough of verification gating on the list. The pattern (objective score, green CI, before/after evidence) ports directly to trading changes, compliance checks and rental ops."
                />
              </ol>
            </div>

            <div className="mt-10 rounded-lg border border-border bg-muted/30 px-5 py-4 not-prose">
              <p className="text-sm text-muted-foreground leading-relaxed">
                <span className="font-medium text-muted-foreground">
                  Source note:
                </span>{" "}
                official upload feed for each of 17 channels, deduplicated by
                video ID, window December 21 to 28, 2026. Quiet this week: Marc
                Lou, The Bootstrapped Founder, Dan Koe, Ben&apos;s Bites, Andrej
                Karpathy. View counts are snapshots at scan time. Episode
                summaries are AI-assisted digests; check the source before
                quoting. Research commentary, not investment, legal, or tax
                advice.
              </p>
            </div>
          </div>

          <nav
            aria-label="Issue navigation"
            className="mt-16 border-t border-border pt-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
          >
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <Link
                href="/pulse/2026-12-21"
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
          </nav>
        </div>
      </article>

      <div className="container mx-auto px-6 max-w-3xl pb-20">
        <WeeklyPulseSignup />
      </div>
    </div>
  );
}
