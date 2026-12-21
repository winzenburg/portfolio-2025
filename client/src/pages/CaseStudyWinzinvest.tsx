import React from 'react';
import { Link } from 'wouter';
import HeroImage from "@/components/HeroImage";
import PageSeo from "@/components/PageSeo";

const BASE = import.meta.env.BASE_URL;
const IMG = (name: string) => `${BASE}images/winzinvest_${name}`;

const CASE_STUDY_PATH = "/case-study/winzinvest";
const CASE_STUDY_TITLE = "Winzinvest: Execution Controls for RIAs | Ryan Winzenburg";
const CASE_STUDY_DESCRIPTION =
  "Systematic execution for RIAs and family offices. Every order across every client account must clear the same rules-based framework before it reaches Interactive Brokers.";
const CASE_STUDY_OG_IMAGE = "/images/winzinvest-hero-2026.webp";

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
        name: "Winzinvest",
        item: "https://winzenburg.com/case-study/winzinvest",
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    headline: "Winzinvest: Execution Controls for RIAs",
    description: CASE_STUDY_DESCRIPTION,
    url: "https://winzenburg.com/case-study/winzinvest",
    image: "https://winzenburg.com/images/winzinvest-hero-2026.webp",
  },
];

interface ScreenshotProps {
  src: string;
  alt: string;
  caption: string;
}

function Screenshot({ src, alt, caption }: ScreenshotProps) {
  return (
    <div className="mb-10 rounded-lg overflow-hidden border border-border/50">
      <img loading="lazy" src={src} alt={alt} className="w-full" />
      <div className="bg-muted px-5 py-3 text-sm text-muted-foreground italic">{caption}</div>
    </div>
  );
}

/** Illustrative only. Not live Winzinvest data. Numbers must stay consistent: executed + blocked = screened. */
const SAMPLE_WHAT_HAPPENED = {
  screened: 30,
  executed: 5,
  blocked: 25,
} as const;

function SampleWhatHappenedToday() {
  const { screened, executed, blocked } = SAMPLE_WHAT_HAPPENED;

  return (
    <aside
      className="mb-10 overflow-hidden rounded-lg border border-border/50 bg-studio-card text-foreground"
      aria-label="Sample What Happened Today dashboard. Illustrative figures only."
    >
      <div className="flex items-center justify-between gap-3 border-b border-border/60 bg-muted px-5 py-3">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
          What Happened Today
        </p>
        <p className="rounded-sm border border-verm-text/30 bg-paper px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-verm-text">
          Sample data
        </p>
      </div>
      <div className="px-5 py-6 sm:px-6">
        <p className="text-sm leading-relaxed text-muted-foreground">
          {executed} trades executed, {blocked} signals rejected by risk gates.
          Illustrative figures only. Not live trading activity.
        </p>
        <dl className="mt-6 grid grid-cols-3 gap-4 text-center sm:gap-6">
          <div>
            <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              Screened
            </dt>
            <dd className="mt-2 text-3xl font-semibold tracking-tight text-foreground">
              {screened}
            </dd>
          </div>
          <div>
            <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              Executed
            </dt>
            <dd className="mt-2 text-3xl font-semibold tracking-tight text-emerald-700">
              {executed}
            </dd>
          </div>
          <div>
            <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              Blocked
            </dt>
            <dd className="mt-2 text-3xl font-semibold tracking-tight text-amber-700">
              {blocked}
            </dd>
          </div>
        </dl>
        <ul className="mt-6 space-y-2 border-t border-border/60 pt-5 text-sm text-muted-foreground">
          <li>Blocked MU: LONG blocked by Position Concentration gate</li>
          <li>Blocked DELL: LONG blocked by Position Concentration gate</li>
          <li>Blocked AMD: LONG blocked by Buying Power gate</li>
        </ul>
      </div>
    </aside>
  );
}

const CaseStudyWinzinvest: React.FC = () => {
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

      {/* Back Link */}
      <div className="fixed top-6 left-6 z-50">
        <Link href="/work" className="flex items-center gap-2 rounded-full border border-ink/15 bg-paper px-4 py-2 text-ink shadow-sm transition-colors duration-200 hover:border-ink/35 hover:bg-studio-card">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            <span className="text-sm font-medium">Back to Work</span>
        </Link>
      </div>

      {/* Hero */}
      <section
        className="studio-case-hero studio-case-hero--framed relative min-h-[65vh] flex items-center justify-center overflow-hidden"
        style={{ "--case-hero-matte": "#fbf6ea" } as React.CSSProperties}
      >
        <div className="absolute inset-0">
          <HeroImage
            src="/images/winzinvest-hero-2026.webp"
            alt="Winzinvest homepage"
            sizes="100vw"
            className="h-full w-full object-contain"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-background/60 to-background" />
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center pt-20">
          <div className="inline-block px-4 py-2 bg-primary/15 border border-primary/20 rounded-full mb-6">
            <span className="text-primary text-sm font-medium tracking-wider">Founder · Fintech · 2024 – Present</span>
          </div>

          <h1 className="font-serif text-6xl md:text-7xl font-bold mb-4 tracking-tight">
            Winzinvest
          </h1>
          <p className="text-muted-foreground text-sm uppercase tracking-widest mb-4 font-medium">
            Execution Controls for RIAs and Family Offices
          </p>
          <div className="w-12 h-px bg-primary mx-auto mb-8" />
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed mb-12">
            Every order across every client account must clear the same rules-based framework before it reaches Interactive Brokers. AI assisted product development and GTM. Trading and investment decisions stay rules-based; there is no AI in that path.
          </p>

          {/* Key Metrics */}
          <div className="grid grid-cols-1 gap-4 max-w-sm mx-auto mb-8">
            <div className="bg-muted backdrop-blur-sm border border-border rounded-lg p-5">
              <div className="text-3xl font-bold text-primary mb-1">17</div>
              <div className="text-sm font-semibold text-foreground uppercase tracking-wider">Risk Gates</div>
              <div className="text-sm text-foreground/70 mt-1">On every order</div>
            </div>
          </div>

          <a
            href="https://winzinvest.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold rounded-lg transition-colors"
          >
            View Live Platform
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </a>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-6 py-16">

        {/* Hero screenshot */}
        <Screenshot
          src={`${BASE}images/winzinvest-hero-2026.webp`}
          alt="Winzinvest live marketing homepage"
          caption="The live Winzinvest homepage: execution controls for RIAs and family offices, with a direct path into the product"
        />

        {/* The Challenge */}
        <section className="mb-16">
          <h2 className="font-serif text-4xl font-bold mb-6">The Challenge</h2>
          <div className="prose prose-lg max-w-none">
            <p className="text-muted-foreground leading-relaxed mb-4">
              For RIAs and family offices, managing options rolls, stop adjustments, regime shifts, and covered call writes across dozens of accounts is operationally brutal. Handling it manually leads to inconsistency, missed trades, and unintended exposure.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              The industry default is to either build an expensive in-house trading desk or settle for passive index rebalancing. Neither works for advisors who want to run systematic, rules-based strategies at scale.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Winzinvest fills this gap with systematic, rules-based execution that connects directly to existing brokerage accounts and applies risk controls without a change in custodian.
            </p>
          </div>
        </section>

        {/* The Solution */}
        <section className="mb-16">
          <h2 className="font-serif text-4xl font-bold mb-6">The Solution</h2>

          <div className="bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-600/30 rounded-lg p-6 mb-8">
            <h3 className="text-xl font-bold mb-3 text-primary">What Winzinvest is</h3>
            <p className="text-muted-foreground leading-relaxed">
              A B2B SaaS execution engine that sits between the advisor's strategy and Interactive Brokers. It automates the repeatable mechanics of rules-based trading while enforcing a rigorous, 17-gate risk framework. Every order must clear all 17 checks before reaching the broker.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-5 mb-10">
            {[
              { title: 'Systematic Execution', desc: 'Automates entries, exits, hard stops, and options rolls based on live market regimes' },
              { title: 'Independent Risk Gates', desc: 'Every order clears 17 checks (drawdown limits, sector exposure, position sizing) before reaching the broker' },
              { title: 'Direct Custodian Integration', desc: 'Connects to Interactive Brokers via API. Assets remain at the custodian; Winzinvest never holds funds' },
              { title: 'Firm-Level Auditability', desc: 'Separates order intent from order result, logging exactly why any signal was executed or blocked' },
            ].map((p) => (
              <div key={p.title} className="bg-muted border border-border rounded-lg p-5">
                <h4 className="font-bold text-foreground mb-2">{p.title}</h4>
                <p className="text-muted-foreground text-sm leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Dashboard */}
        <section className="mb-16">
          <h2 className="font-serif text-4xl font-bold mb-6">The Dashboard</h2>
          <p className="text-muted-foreground leading-relaxed mb-8">
            The dashboard is the operational nerve center. It surfaces immediate risk state at a glance: net liquidation value, leverage, daily P&L, execution regime, and active macro events. When real capital is at risk, the screen shows risk state first and leaves vanity metrics out.
          </p>

          <Screenshot
            src={IMG('01_dashboard_overview.webp')}
            alt="Winzinvest dashboard overview"
            caption="Dashboard overview: system health, setup progress, and live macro events driving execution context"
          />

          <div className="grid md:grid-cols-2 gap-4 mb-8">
            <div className="rounded-lg overflow-hidden border border-border/50">
              <img loading="lazy" src={IMG('02_dashboard_equity_curve.webp')} alt="Equity curve" className="w-full" />
              <div className="bg-muted px-4 py-2 text-sm text-muted-foreground italic">Equity curve and portfolio-level performance metrics</div>
            </div>
            <div className="rounded-lg overflow-hidden border border-border/50">
              <img loading="lazy" src={IMG('06_dashboard_performance.webp')} alt="Performance tab" className="w-full" />
              <div className="bg-muted px-4 py-2 text-sm text-muted-foreground italic">Performance tab with detailed return attribution</div>
            </div>
            <div className="rounded-lg overflow-hidden border border-border/50">
              <img loading="lazy" src={IMG('04_dashboard_portfolio.webp')} alt="Portfolio tab" className="w-full" />
              <div className="bg-muted px-4 py-2 text-sm text-muted-foreground italic">Portfolio tab: open positions with real-time P&L</div>
            </div>
            <div className="rounded-lg overflow-hidden border border-border/50">
              <img loading="lazy" src={IMG('05_dashboard_risk.webp')} alt="Risk tab" className="w-full" />
              <div className="bg-muted px-4 py-2 text-sm text-muted-foreground italic">Risk tab: exposure limits and gate status</div>
            </div>
          </div>
        </section>

        {/* Product Breakthrough */}
        <section className="mb-16">
          <div className="border border-cyan-600/40 rounded-xl p-8 bg-gradient-to-br from-cyan-900/10 to-blue-900/10">
            <div className="text-primary text-sm font-semibold uppercase tracking-widest mb-3">Product Breakthrough</div>
            <h2 className="font-serif text-3xl font-bold mb-4">Execution Controls, Not Trading Signals</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              The early positioning was "better trading signals." It didn't land. The real pain point for wealth managers isn't finding trade ideas; it's the mechanical execution and compliance tracking of those ideas across multiple client accounts.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              By building the Firm Command Center for multi-account oversight, Winzinvest became an operational necessity rather than just a research tool. The value proposition shifted from "signals" to "execution controls," and the product finally had a clear, defensible category.
            </p>
          </div>
        </section>

        {/* What Happened Today */}
        <section className="mb-16">
          <h2 className="font-serif text-4xl font-bold mb-6">Transparent Execution Logic</h2>
          <p className="text-muted-foreground leading-relaxed mb-8">
            The "What Happened Today" module is one of the most important design decisions in the product. It shows what was blocked and exactly which risk gate triggered the block, alongside what executed. Advisors can hand this to a compliance officer and it explains itself. That's rare in trading software.
          </p>
          <SampleWhatHappenedToday />
        </section>

        {/* Signals */}
        <section className="mb-16">
          <h2 className="font-serif text-4xl font-bold mb-6">Trading Signals</h2>
          <p className="text-muted-foreground leading-relaxed mb-8">
            The Signals view surfaces daily trade candidates with conviction scores, entry/stop/target levels, and risk-to-reward ratios. Manual-tier subscribers use this as a decision framework; automation-tier subscribers have it executed directly. The same signal powers both tiers.
          </p>

          <Screenshot
            src={IMG('08_signals.webp')}
            alt="Trading signals page"
            caption="Signals page with full methodology guide so advisors understand exactly how to interpret each field"
          />
          <Screenshot
            src={IMG('09_signals_cards.webp')}
            alt="Signal cards view"
            caption="Signal cards: conviction, direction, entry, stop, target, and R:R ratio on every setup"
          />
        </section>

        {/* System Architecture */}
        <section className="mb-16">
          <h2 className="font-serif text-4xl font-bold mb-6">System Architecture</h2>
          <p className="text-muted-foreground leading-relaxed mb-8">
            The platform is built on a core principle: risk controls are designed to block, not to enable. Every order passes through four stages before execution, and the system logs each stage whether the order fires or not.
          </p>

          <div className="space-y-4 mb-10">
            {[
              { n: '01', title: 'Signal Generation', desc: 'Screens strategy candidates (momentum longs, shorts, mean reversion) and options overlay opportunities against the current market regime' },
              { n: '02', title: 'Validation Center', desc: 'Orders pass through the 17-gate framework. If data is missing or risk state is ambiguous, the order is rejected and logged with the specific gate that blocked it' },
              { n: '03', title: 'Broker Routing', desc: 'Eligible orders route directly to IBKR. Hard stops are placed immediately at the broker level, ensuring protection even if software connectivity drops' },
              { n: '04', title: 'Session Monitoring', desc: 'Positions are tracked continuously, managing profit targets, failed-setup exits, and auto-rolling options at 7 DTE' },
            ].map((s) => (
              <div key={s.n} className="flex gap-5 bg-muted border border-border rounded-lg p-5">
                <div className="text-2xl font-bold text-primary/80 font-serif w-8 shrink-0">{s.n}</div>
                <div>
                  <div className="font-semibold text-foreground mb-1">{s.title}</div>
                  <div className="text-muted-foreground text-sm leading-relaxed">{s.desc}</div>
                </div>
              </div>
            ))}
          </div>

          <Screenshot
            src={IMG('07_dashboard_system.webp')}
            alt="System status tab"
            caption="System tab: live execution engine status, broker connection health, and session state"
          />
        </section>

        {/* Firm Command Center */}
        <section className="mb-16">
          <h2 className="font-serif text-4xl font-bold mb-6">Firm Command Center</h2>
          <p className="text-muted-foreground leading-relaxed mb-8">
            Phase 3 of the product introduces multi-account oversight. Advisors get firm-wide status, a sleeve registry, and a governance queue that surfaces items requiring compliance attention. The authenticated workspace keeps the firm's context persistent across all views, so context never gets lost when switching between accounts.
          </p>
          <Screenshot
            src={IMG('10_firm_command_center.webp')}
            alt="Firm Command Center"
            caption="Firm Command Center: multi-account NLV, P&L, open positions, and governance queue from a single authenticated workspace"
          />
        </section>

        <section className="mb-16">
          <h2 className="font-serif text-4xl font-bold mb-6">Platform overview</h2>

          <div className="grid gap-4 mb-8">
            <div className="rounded-lg overflow-hidden border border-border/50">
              <img loading="lazy" src={IMG('13_platform.webp')} alt="Winzinvest platform overview for advisor onboarding" className="w-full" />
              <div className="bg-muted px-4 py-2 text-sm text-muted-foreground italic">Platform overview page for advisor onboarding</div>
            </div>
          </div>

          <Screenshot
            src={IMG('11_pricing.webp')}
            alt="Pricing page"
            caption="Pricing: tiered access from manual signals to full automation, structured for RIA firm billing"
          />
        </section>

        {/* Technical Stack */}
        <section className="mb-16">
          <h2 className="font-serif text-4xl font-bold mb-6">Technical Stack</h2>
          <div className="grid md:grid-cols-2 gap-5">
            <div className="bg-muted border border-border rounded-lg p-6">
              <h4 className="text-sm font-bold text-primary uppercase tracking-wider mb-4">Frontend</h4>
              <ul className="space-y-2 text-muted-foreground text-sm">
                <li>Next.js (App Router)</li>
                <li>React</li>
                <li>Tailwind CSS</li>
              </ul>
            </div>
            <div className="bg-muted border border-border rounded-lg p-6">
              <h4 className="text-sm font-bold text-primary uppercase tracking-wider mb-4">Execution Engine</h4>
              <ul className="space-y-2 text-muted-foreground text-sm">
                <li>Python</li>
                <li>Interactive Brokers API</li>
                <li>Dedicated trading hosts</li>
              </ul>
            </div>
            <div className="bg-muted border border-border rounded-lg p-6">
              <h4 className="text-sm font-bold text-primary uppercase tracking-wider mb-4">Data & State</h4>
              <ul className="space-y-2 text-muted-foreground text-sm">
                <li>PostgreSQL</li>
                <li>Redis</li>
              </ul>
            </div>
            <div className="bg-muted border border-border rounded-lg p-6">
              <h4 className="text-sm font-bold text-primary uppercase tracking-wider mb-4">Infrastructure</h4>
              <ul className="space-y-2 text-muted-foreground text-sm">
                <li>Vercel (frontend)</li>
                <li>Dedicated trading hosts (execution)</li>
              </ul>
            </div>
          </div>
        </section>

        {/* What This Demonstrates */}
        <section className="mb-16">
          <h2 className="font-serif text-4xl font-bold mb-6">What This Demonstrates</h2>
          <div className="space-y-5">
            <div className="bg-muted border border-cyan-700/30 rounded-lg p-6">
              <h4 className="font-bold text-foreground mb-2">Mission-critical software design</h4>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Winzinvest operates where accuracy and risk management are non-negotiable. Every interface decision was made with real capital consequences in mind: information hierarchy, transparent logic, calm visual language, and zero tolerance for ambiguity in execution state.
              </p>
            </div>
            <div className="bg-muted border border-cyan-700/30 rounded-lg p-6">
              <h4 className="font-bold text-foreground mb-2">Systems thinking beyond the UI</h4>
              <p className="text-muted-foreground text-sm leading-relaxed">
                The product required architecting fault-tolerant execution pipelines, beyond just screens. The 17-gate validation system, hard stops at the broker level, and session monitoring are all engineering decisions with direct UX consequences.
              </p>
            </div>
            <div className="bg-muted border border-cyan-700/30 rounded-lg p-6">
              <h4 className="font-bold text-foreground mb-2">B2B SaaS in a regulated space</h4>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Building for RIAs means understanding compliance requirements, custodian relationships, and fiduciary obligations. The product integrates with existing legacy infrastructure (IBKR), never touches client funds, and produces auditable logs that hold up to regulatory scrutiny.
              </p>
            </div>
          </div>
        </section>

        <section className="mb-16">
          <h2 className="font-serif text-4xl font-bold mb-6">Where the customer costs are</h2>
          <div className="prose prose-lg max-w-none">
            <p className="text-muted-foreground leading-relaxed mb-4">
              The product can be built quickly now. Getting an advisor to choose it is the part that stays slow. In{" "}
              <Link
                href="/articles/the-product-got-cheap-the-customer-didnt"
                className="text-primary underline-offset-4 hover:underline"
              >
                The Product Got Cheap. The Customer Didn&apos;t.
              </Link>
              , Winzinvest is one of four builds where credibility and distribution stayed hard, because the buyers are skeptical by training and the market is regulated. The Customer Cost Map in that article sorts what a buyer pays to choose a product into five costs: Attention, Trust, Switching, Risk and Effort.
            </p>
            <ul className="mb-4 space-y-3 pl-6 leading-relaxed text-muted-foreground list-disc">
              <li>
                <strong className="text-foreground">Attention.</strong> The early positioning was &quot;better trading signals,&quot; and it didn&apos;t land. Leading with execution controls gives an advisor a clearer answer to what the product is for.
              </li>
              <li>
                <strong className="text-foreground">Trust.</strong> &quot;What Happened Today&quot; shows what executed, what was blocked and which risk gate blocked it, so an advisor can see the logic and hand it to a compliance officer.
              </li>
              <li>
                <strong className="text-foreground">Switching.</strong> Winzinvest connects to Interactive Brokers through its API, and client assets stay at the custodian. An advisor does not change custodian to use it.
              </li>
              <li>
                <strong className="text-foreground">Risk.</strong> Every order clears 17 checks before it reaches the broker, and a blocked order is logged with the gate that stopped it. Hard stops are placed at the broker level.
              </li>
              <li>
                <strong className="text-foreground">Effort.</strong> The engine handles the repeatable mechanics, such as options rolls and stop adjustments, across client accounts. The platform overview page supports advisor onboarding.
              </li>
            </ul>
          </div>
        </section>

        {/* CTA */}
        <section className="border-t border-border pt-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <p className="text-muted-foreground text-sm mb-1">See it live</p>
            <a
              href="https://winzinvest.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-primary hover:text-primary transition-colors font-semibold text-lg"
            >
              Visit Winzinvest.com
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
          </div>
          <Link href="/contact?intent=consulting" className="inline-flex items-center gap-2 px-6 py-3 bg-muted hover:bg-white/15 border border-border text-foreground font-semibold rounded-lg transition-colors">
              Let's Talk
          </Link>
        </section>

      </div>
    </div>
  );
};

export default CaseStudyWinzinvest;
