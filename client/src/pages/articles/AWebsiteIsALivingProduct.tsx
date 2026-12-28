import { ArrowLeft } from "lucide-react";
import NewsletterSignup from "@/components/NewsletterSignup";
import ArticleAuthorBio from "@/components/ArticleAuthorBio";
import ResponsiveNav from "@/components/ResponsiveNav";
import { Link } from "wouter";
import { Helmet } from "react-helmet-async";
import HeroImage from "@/components/HeroImage";

const ARTICLE_TITLE = "A Website Is a Living Product, Not a Brochure";

const HERO_ALT =
  "Six figures in long coats stand at six cobalt-blue instrument consoles spaced around a closed cream loop path, each console marked by a small red flag, under a teal sky with a pale yellow sun.";

const ARTICLE_DESCRIPTION =
  "How I run six web properties as one designer: RARRA as the decision spine, Kinetic UI as the shared system, and PostHog plus Search Console feeding a weekly AI-assisted loop.";

export default function AWebsiteIsALivingProduct() {
  return (
    <div className="min-h-screen bg-background">
      <ResponsiveNav currentPage="articles" />

      {/* Literal strings here: generate-indexable-html.mjs reads these tags from source and can't resolve constants. */}
      <Helmet>
        <title>A Website Is a Living Product, Not a Brochure | Ryan Winzenburg</title>
        <meta name="description" content="How I run six web properties as one designer: RARRA as the decision spine, Kinetic UI as the shared system, and PostHog plus Search Console feeding a weekly AI-assisted loop." />
        <meta property="og:title" content="A Website Is a Living Product, Not a Brochure" />
        <meta property="og:description" content="How I run six web properties as one designer: RARRA as the decision spine, Kinetic UI as the shared system, and PostHog plus Search Console feeding a weekly AI-assisted loop." />
        <meta property="og:url" content="https://winzenburg.com/articles/a-website-is-a-living-product" />
        <meta property="og:image" content="https://winzenburg.com/images/articles/a-website-is-a-living-product-hero.webp" />
        <meta property="og:image:alt" content={HERO_ALT} />
        <meta property="og:type" content="article" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:image" content="https://winzenburg.com/images/articles/a-website-is-a-living-product-hero.webp" />
        <meta name="twitter:image:alt" content={HERO_ALT} />
        <link rel="canonical" href="https://winzenburg.com/articles/a-website-is-a-living-product" />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Article",
          headline: ARTICLE_TITLE,
          description: ARTICLE_DESCRIPTION,
          author: {
            "@type": "Person",
            name: "Ryan Winzenburg",
            jobTitle: "Product and AI Partner",
            url: "https://winzenburg.com",
          },
          datePublished: "2026-12-27",
          url: "https://winzenburg.com/articles/a-website-is-a-living-product",
          image: "https://winzenburg.com/images/articles/a-website-is-a-living-product-hero.webp",
          mainEntityOfPage: { "@type": "WebPage", "@id": "https://winzenburg.com/articles/a-website-is-a-living-product" },
          publisher: { "@id": "https://winzenburg.com/#organization" },
        })}</script>
      </Helmet>

      <article className="pt-10 pb-16 md:pt-14">
        <div className="container mx-auto px-6 max-w-4xl">
          <Link href="/articles" className="inline-flex items-center gap-2 text-primary hover:text-primary transition-colors mb-8">
              <ArrowLeft className="w-4 h-4" />
              Back to Articles
          </Link>

          <div className="mb-12 rounded-lg overflow-hidden">
            <HeroImage
              src="/images/articles/a-website-is-a-living-product-hero.webp"
              alt={HERO_ALT}
              sizes="100vw"
              className="w-full h-auto"
            />
          </div>

          <div className="flex items-center gap-4 text-sm text-muted-foreground mb-6">
            <span>December 27, 2026</span>
            <span>•</span>
            <span>9 min read</span>
          </div>

          <div className="mb-12">
            <h1 className="text-4xl md:text-5xl font-medium text-foreground mb-6 leading-tight text-balance">
              {ARTICLE_TITLE}
            </h1>

            <p className="text-xl text-muted-foreground leading-relaxed text-pretty">
              {ARTICLE_DESCRIPTION}
            </p>
          </div>

          <div className="prose prose-lg max-w-none [&_p]:mb-6 [&_p:last-child]:mb-0 [&_blockquote]:my-8 [&_blockquote:last-child]:mb-0">

            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              I run six web properties. Five of them are winzenburg.com, clients.winzenburg.com, kinetic-ui.com, foundpath.app, and winzinvest.com with labs.winzinvest.com. Each one has its own audience and its own brand. I'm the designer on all of them, and most weeks I'm also the one writing the copy, shipping the code in Cursor, and reading the numbers.
            </p>

            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              That setup breaks if you treat each site as a brochure. A brochure gets redesigned every year or two, everyone admires it for a month, and nobody checks whether it did anything. A product gets watched. You see where people arrive, what they read, where they stall, and you change the thing that is holding them back. Then you watch again.
            </p>

            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              So I built a loop instead of a redesign calendar. It has four parts: a framework for deciding what matters, a design system that keeps six brands consistent, instrumentation that shows what visitors and search engines do, and a weekly AI-assisted routine that turns what I learn into reviewed changes.
            </p>

            <h2 className="text-3xl font-medium text-foreground mt-12 mb-6 text-balance">
              The decision spine: RARRA
            </h2>

            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              Most web work gets judged on traffic. More visitors, more impressions, a nicer chart. Traffic is the easiest number to grow and often the least useful one to chase.
            </p>

            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              I use RARRA, Thomas Petit and Gabor Papp's retention-first reordering of Dave McClure's AARRR pirate metrics. It keeps the same five stages and changes the order:
            </p>

            <ul className="list-disc pl-6 space-y-3 text-muted-foreground leading-relaxed mb-6">
              <li><strong className="text-foreground">Retention.</strong> Cohort curves, DAU/MAU, stickiness, churn.</li>
              <li><strong className="text-foreground">Activation.</strong> Time to value, and whether people reach the "aha" milestone.</li>
              <li><strong className="text-foreground">Referral.</strong> Organic invites, K-factor, review and share loops.</li>
              <li><strong className="text-foreground">Revenue.</strong> Net revenue retention, payback period, expansion MRR.</li>
              <li><strong className="text-foreground">Acquisition.</strong> Qualified signups, channel CAC, organic versus paid mix.</li>
            </ul>

            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              Acquisition comes last on purpose. If people arrive and leave without finding value, or find value once and never come back, more traffic pours into a leaky bucket. RARRA makes you find the leak first.
            </p>

            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              The five stages hold across very different kinds of site, but what each stage means changes with the business behind it. I run three kinds. Foundpath and Winzinvest are products people log into. Camp Luxe, my short-term rental business, is a booking site where nobody logs in. winzenburg.com and kinetic-ui.com are services sites, where the goal is a conversation that turns into paid work. Reading RARRA the same way on all three would send me after the wrong numbers.
            </p>

            <div className="not-prose my-10 grid md:grid-cols-3 gap-6">
              <div className="bg-muted border border-border rounded-lg p-6">
                <div className="text-clay text-sm font-medium mb-2">Products people log into</div>
                <div className="text-foreground font-semibold mb-4">Foundpath, Winzinvest</div>
                <ul className="space-y-3 text-sm text-muted-foreground leading-relaxed">
                  <li><strong className="text-foreground">Retention:</strong> DAU/MAU, cohort curves, churn</li>
                  <li><strong className="text-foreground">Activation:</strong> the first "aha" event, like a finished assessment</li>
                  <li><strong className="text-foreground">Referral:</strong> invites and shared results</li>
                  <li><strong className="text-foreground">Revenue:</strong> paid plans, upgrades, net revenue retention</li>
                  <li><strong className="text-foreground">Acquisition:</strong> qualified signups by channel</li>
                </ul>
              </div>
              <div className="bg-muted border border-border rounded-lg p-6">
                <div className="text-clay text-sm font-medium mb-2">A booking site</div>
                <div className="text-foreground font-semibold mb-4">Camp Luxe</div>
                <ul className="space-y-3 text-sm text-muted-foreground leading-relaxed">
                  <li><strong className="text-foreground">Retention:</strong> guests who come back for another stay</li>
                  <li><strong className="text-foreground">Activation:</strong> a visitor who checks dates for a property</li>
                  <li><strong className="text-foreground">Referral:</strong> reviews and guests who send friends</li>
                  <li><strong className="text-foreground">Revenue:</strong> direct bookings that skip the platform fee</li>
                  <li><strong className="text-foreground">Acquisition:</strong> travelers searching the right town and dates</li>
                </ul>
              </div>
              <div className="bg-muted border border-border rounded-lg p-6">
                <div className="text-clay text-sm font-medium mb-2">A services site</div>
                <div className="text-foreground font-semibold mb-4">winzenburg.com, kinetic-ui.com</div>
                <ul className="space-y-3 text-sm text-muted-foreground leading-relaxed">
                  <li><strong className="text-foreground">Retention:</strong> readers who come back and newsletter subscribers who keep opening</li>
                  <li><strong className="text-foreground">Activation:</strong> a second article read, or a visit to an offer page</li>
                  <li><strong className="text-foreground">Referral:</strong> articles shared and newsletters forwarded</li>
                  <li><strong className="text-foreground">Revenue:</strong> booked calls that turn into paid work, and first projects that lead to a second</li>
                  <li><strong className="text-foreground">Acquisition:</strong> visitors from the roles and companies I work with</li>
                </ul>
              </div>
            </div>

            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              The booking site is the useful middle case. There's no login, so DAU/MAU means nothing there, but a returning guest is retention in the plainest sense, and a booking made directly instead of through a platform is revenue the business keeps. The stage stays the same. The measure is chosen for the business.
            </p>

            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              On a website, I tag every proposed change to the stage it should move. A new hero image with no stage attached is a taste decision. A rewritten title on a page that already ranks on page one but gets no clicks is an acquisition change with a clear measure. A clearer first step after signup is activation. Tagging forces the question I want answered before any work starts: which stage is the binding constraint on this site right now?
            </p>

            <h2 className="text-3xl font-medium text-foreground mt-12 mb-6 text-balance">
              The systems artifact: Kinetic UI across multiple properties
            </h2>

            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              Running six properties alone only works if the interface layer is shared. Mine is <a href="https://kinetic-ui.com" target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4">Kinetic UI</a>, my own design system: 178 React components, shared semantic tokens, and a rule that components use semantic tokens rather than raw color values.
            </p>

            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              Brand differences come from theming. Setting a <code className="text-primary">data-product</code> attribute on the root swaps the token values, so the same button, card, or form takes on a different brand without a fork. Each property keeps its own color, type feel, and personality, while spacing, states, focus behavior, and component structure stay the same underneath. When I fix an edge state once, the fix is available everywhere the component is used.
            </p>

            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              This matters more now that AI writes a lot of the UI. AI drafts fast, and it will happily produce a plausible button that ignores the tokens, skips the disabled and error states, or puts muted text on a background it can't pass contrast against. My rule is that AI drafts, and I own token compliance, edge states, contrast, and accessibility before anything ships. The system is what makes that review fast, because there's a clear standard to check against.
            </p>

            <h2 className="text-3xl font-medium text-foreground mt-12 mb-6 text-balance">
              The instrumentation layer: wiring AEO, SEO, and behavioral data
            </h2>

            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              A loop needs signals. I wired the six properties into PostHog for behavior: funnels, Session Replay, and custom events on the calls to action that matter. I also track referrals from AI assistants, including ChatGPT, Perplexity, Claude, Gemini, Copilot, and Grok, so I can see whether answer engines are sending people to these sites. That's the AEO side.
            </p>

            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              For SEO, Google Search Console is synced into PostHog, so queries, impressions, clicks, and positions sit in the same dashboards as on-site behavior. Seeing "this page showed up on page one and got zero clicks" next to what visitors do after they land is what makes a diagnosis possible.
            </p>

            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              For the products people log into, this is how each stage maps to PostHog and what it takes to measure it:
            </p>

            <div tabIndex={0} role="region" aria-label="RARRA instrumentation table, scrolls sideways" className="not-prose overflow-x-auto my-8 rounded-lg border border-border">
              <table className="min-w-full bg-muted">
                <caption className="sr-only">RARRA stages mapped to PostHog instrumentation for products people log into</caption>
                <thead className="bg-muted/30">
                  <tr>
                  <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Stage</th>
                  <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">What it measures</th>
                  <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Where it lives</th>
                  <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">What it takes</th>
                  </tr>
                </thead>
                <tbody className="bg-muted divide-y divide-border">
                <tr>
                  <td className="px-4 py-4 align-top font-medium text-foreground whitespace-nowrap">Retention</td>
                  <td className="px-4 py-4 align-top text-sm text-foreground min-w-[12rem]">Cohort curves, DAU/MAU, stickiness</td>
                  <td className="px-4 py-4 align-top text-sm text-foreground min-w-[12rem]">Native in PostHog (Retention and Stickiness insights)</td>
                  <td className="px-4 py-4 align-top text-sm text-foreground min-w-[12rem]">Call <code className="text-primary">posthog.identify(userId)</code> on login and fire a real in-app value event, beyond marketing pageviews</td>
                </tr>
                <tr>
                  <td className="px-4 py-4 align-top font-medium text-foreground whitespace-nowrap">Retention</td>
                  <td className="px-4 py-4 align-top text-sm text-foreground min-w-[12rem]">Subscription churn</td>
                  <td className="px-4 py-4 align-top text-sm text-foreground min-w-[12rem]">Stripe synced to PostHog Data Warehouse</td>
                  <td className="px-4 py-4 align-top text-sm text-foreground min-w-[12rem]">Connect Stripe as a Data Warehouse source, the same pattern as Search Console</td>
                </tr>
                <tr>
                  <td className="px-4 py-4 align-top font-medium text-foreground whitespace-nowrap">Activation</td>
                  <td className="px-4 py-4 align-top text-sm text-foreground min-w-[12rem]">Time to value, "aha" milestone completion</td>
                  <td className="px-4 py-4 align-top text-sm text-foreground min-w-[12rem]">Native in PostHog (Funnels and Time to Convert)</td>
                  <td className="px-4 py-4 align-top text-sm text-foreground min-w-[12rem]">Define and fire one "aha" event per product, such as first assessment completed in Foundpath</td>
                </tr>
                <tr>
                  <td className="px-4 py-4 align-top font-medium text-foreground whitespace-nowrap">Referral</td>
                  <td className="px-4 py-4 align-top text-sm text-foreground min-w-[12rem]">Organic invites, K-factor, review and share loops</td>
                  <td className="px-4 py-4 align-top text-sm text-foreground min-w-[12rem]">PostHog custom events and HogQL</td>
                  <td className="px-4 py-4 align-top text-sm text-foreground min-w-[12rem]">Instrument <code className="text-primary">invite_sent</code>, <code className="text-primary">share_link_clicked</code>, and <code className="text-primary">referred_signup</code> with a <code className="text-primary">referrer_id</code> or referral code, then compute K-factor in HogQL</td>
                </tr>
                <tr>
                  <td className="px-4 py-4 align-top font-medium text-foreground whitespace-nowrap">Revenue</td>
                  <td className="px-4 py-4 align-top text-sm text-foreground min-w-[12rem]">NRR, expansion MRR</td>
                  <td className="px-4 py-4 align-top text-sm text-foreground min-w-[12rem]">Stripe synced to PostHog Revenue Analytics and Data Warehouse</td>
                  <td className="px-4 py-4 align-top text-sm text-foreground min-w-[12rem]">Native Stripe source in PostHog, which tracks upgrades, downgrades, and churned MRR by cohort</td>
                </tr>
                <tr>
                  <td className="px-4 py-4 align-top font-medium text-foreground whitespace-nowrap">Revenue</td>
                  <td className="px-4 py-4 align-top text-sm text-foreground min-w-[12rem]">Payback period</td>
                  <td className="px-4 py-4 align-top text-sm text-foreground min-w-[12rem]">Stripe and spend data in HogQL</td>
                  <td className="px-4 py-4 align-top text-sm text-foreground min-w-[12rem]">Join cohort gross margin from Stripe against channel spend</td>
                </tr>
                <tr>
                  <td className="px-4 py-4 align-top font-medium text-foreground whitespace-nowrap">Acquisition</td>
                  <td className="px-4 py-4 align-top text-sm text-foreground min-w-[12rem]">Qualified signups, organic versus paid mix</td>
                  <td className="px-4 py-4 align-top text-sm text-foreground min-w-[12rem]">Native in PostHog (UTMs, referrers, Search Console)</td>
                  <td className="px-4 py-4 align-top text-sm text-foreground min-w-[12rem]">Live on the sites today; add a signup property for ICP qualification</td>
                </tr>
                <tr>
                  <td className="px-4 py-4 align-top font-medium text-foreground whitespace-nowrap">Acquisition</td>
                  <td className="px-4 py-4 align-top text-sm text-foreground min-w-[12rem]">Channel CAC</td>
                  <td className="px-4 py-4 align-top text-sm text-foreground min-w-[12rem]">PostHog Data Warehouse and a spend source</td>
                  <td className="px-4 py-4 align-top text-sm text-foreground min-w-[12rem]">Connect ad platforms (Google, Meta, LinkedIn) or keep a lightweight monthly spend table for outbound and content costs</td>
                </tr>
                </tbody>
              </table>
            </div>

            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              Today the loop reads acquisition and on-site behavior well. The rest of RARRA needs two additions: <code className="text-primary">posthog.identify()</code> on login with a real value event, and Stripe connected to the PostHog Data Warehouse. Until those are on, I treat retention and revenue as the next layer of the loop and make decisions from the stages I can measure.
            </p>

            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              The services sites need less wiring and one thing PostHog can't see. Offer page visits, scroll depth on pricing and clicks on the booking link are custom events, and together they show intent long before anyone books. The rest happens offline. A call, a proposal and a signature don't fire events, so I ask every new contact how they found me and keep a simple record of which source led to which paid work. At my volume, that record says more than any dashboard.
            </p>

            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              Shipping the tracking across Netlify and Vercel turned up a few catches worth planning for:
            </p>

            <ul className="list-disc pl-6 space-y-3 text-muted-foreground leading-relaxed mb-6">
              <li><strong className="text-foreground">Security headers.</strong> A site with a strict security policy blocks analytics until you allow it on purpose, so plan that change with the tracking rather than after it.</li>
              <li><strong className="text-foreground">Preview traffic.</strong> The client portal and labs.winzinvest.com send events only from their live hostnames, so localhost and Netlify or Vercel preview deploys stay out of the data.</li>
              <li><strong className="text-foreground">Private content.</strong> The client portal masks every input and all text in Session Replay, since those pages hold client material. The live build also fails if it would ship anything private.</li>
              <li><strong className="text-foreground">Brand isolation.</strong> On labs.winzinvest.com, the build verification checks that the parent brand's name doesn't appear in the built output, so the analytics code compares hostnames label by label to avoid writing that string into the bundle.</li>
            </ul>

            <h2 className="text-3xl font-medium text-foreground mt-12 mb-6 text-balance">
              Live diagnosis: what 30 days of real data showed
            </h2>

            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              The first 30-day read gave three different answers on three sites.
            </p>

            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              <strong className="text-foreground">Winzinvest (www.winzinvest.com).</strong> Search Console impressions climbed more than 60% over the prior 30 days, yet overall click-through rate stayed under 0.4%. A core commercial query ("ria trading software") drew steady impressions with a 0% click-through rate, and several solution and article pages sat on page one or two. Google is showing these pages. Searchers aren't choosing them. That's a snippet and click-through problem, and the fix is titles and meta descriptions that match what the searcher typed. A redesign wouldn't touch it.
            </p>

            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              <strong className="text-foreground">winzenburg.com.</strong> Weekly human traffic tripled over the 30-day window, with LinkedIn and kinetic-ui.com as the top outside referrers. At the same time, several pages sat in the lower half of page one with a 0% click-through rate: <code className="text-primary">/work/</code>, <code className="text-primary">/articles/micro-interactions/</code>, <code className="text-primary">/gallery/</code>, and <code className="text-primary">/articles/gamification-done-right/</code>. So there are two moves. Tighten the titles and meta descriptions on those page-one pages, and keep building the cross-property links that are already sending people over.
            </p>

            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              <strong className="text-foreground">Foundpath (foundpath.app).</strong> Engagement was strong once visitors landed: nearly 9% clicked the primary CTA, a third of those started for free, and most of those free starts went on to initiate checkout. Meanwhile, organic search impressions were barely registering in Search Console. The page is doing its job for the people who reach it. The constraint is getting found at all, which is a distribution problem. Rewriting the page or its metadata would spend effort where the data shows no leak.
            </p>

            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              Three sites, three different constraints. Without the stage tags and the joined data, all three could have ended up in the same redesign backlog.
            </p>

            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              All three answers landed on acquisition, which looks odd for a framework that puts acquisition last. It's the order working as intended. RARRA asks you to check for the leak before you buy more traffic. Where I could read the later stages, as on Foundpath, the funnel held once people arrived. So the binding constraint really was getting found, and the fixes went there on purpose instead of by habit.
            </p>

            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              I also chose not to run A/B tests. At these traffic levels, a test would take a long time to separate a real difference from noise, and a result read too early would be worse than no result. Session Replay and direct snippet fixes give me more to act on for less effort. I'll use experiments when a site has the traffic to support them.
            </p>

            <h2 className="text-3xl font-medium text-foreground mt-12 mb-6 text-balance">
              The AI operating loop: scaling a solo seat
            </h2>

            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              Every Monday I spend about 15 minutes in PostHog and Search Console across the properties. I look for pages that gained impressions without clicks, funnels that lost people at a step, and referrers that changed. Once a month I check AI assistant referrals to see whether answer engines are sending anyone.
            </p>

            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              When a gap shows up, I work in Cursor. I give it the query or funnel data and the page involved, and it drafts a before-and-after change: a new title and meta description, a clearer call to action, a cross-link from a related property. The change comes back as a pull request with the current version and the proposed version side by side, so review is quick and specific. I check it against the data, the brand, and the Kinetic UI tokens, and I approve every merge myself.
            </p>

            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              AI saves the drafting time. Deciding which constraint to fix, and whether the fix is right, stays with me, and the following Monday's check shows whether the change moved anything.
            </p>

            <h2 className="text-3xl font-medium text-foreground mt-12 mb-6 text-balance">
              What revenue means on a services site
            </h2>

            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              On a product, net revenue retention tells you whether customers stay and grow. A services site has its own version, and it's the number I care most about on winzenburg.com. Someone reads an article, subscribes to the newsletter, and keeps opening it. At some point they book a call. The first paid step is a short, fixed engagement, the Product Investment Review. Some of those turn into Product Validation, and some of those into a monthly Embedded Product and AI Lead role. How many first engagements lead to a second is my retention and my expansion in one number.
            </p>

            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              That changes what I fix. A page that brings in lots of readers who never come back is an acquisition win and a retention problem. A page that sends a few of the right people to the services page is worth more than a page that tops the traffic chart.
            </p>

            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              If you'd like this loop on your own site or product, the{" "}
              <Link href="/services" className="text-primary underline underline-offset-4">Product Investment Review</Link>
              {" "}is where I'd start: five business days to find the stage that's holding your growth back and what to change first.
            </p>
          </div>

          <ArticleAuthorBio />
          <NewsletterSignup />
        </div>
      </article>
    </div>
  );
}
