import { ArrowLeft } from "lucide-react";
import NewsletterSignup from "@/components/NewsletterSignup";
import ArticleAuthorBio from "@/components/ArticleAuthorBio";
import ArticleFaq from "@/components/ArticleFaq";
import ResponsiveNav from "@/components/ResponsiveNav";
import { Link } from "wouter";
import { Helmet } from "react-helmet-async";
import HeroImage from "@/components/HeroImage";

const ARTICLE_TITLE = "What Does One Decision Cost?";

const HERO_ALT =
  "Two balance scales on warm paper. One pan holds a single checklist page and the other is piled with coins, hourglasses and crumpled papers, while a woman in orange shrugs between them and a small blue robot waits nearby.";

const ARTICLE_DESCRIPTION =
  "AI spend shows up as seats and API invoices. The number that decides whether a workflow pays is the cost of one decision against its value, and design sets it.";

export default function WhatDoesOneDecisionCost() {
  return (
    <div className="min-h-screen bg-background">
      <ResponsiveNav currentPage="articles" />

      {/* Literal strings here: generate-indexable-html.mjs reads these tags from source and can't resolve constants. */}
      <Helmet>
        <title>What Does One Decision Cost? | Ryan Winzenburg</title>
        <meta name="description" content="AI spend shows up as seats and API invoices. The number that decides whether a workflow pays is the cost of one decision against its value, and design sets it." />
        <meta property="og:title" content="What Does One Decision Cost?" />
        <meta property="og:description" content="AI spend shows up as seats and API invoices. The number that decides whether a workflow pays is the cost of one decision against its value, and design sets it." />
        <meta property="og:url" content="https://winzenburg.com/articles/what-does-one-decision-cost" />
        <meta property="og:image" content="https://winzenburg.com/images/articles/what-does-one-decision-cost-hero.webp" />
        <meta property="og:image:alt" content={HERO_ALT} />
        <meta property="og:type" content="article" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:image" content="https://winzenburg.com/images/articles/what-does-one-decision-cost-hero.webp" />
        <meta name="twitter:image:alt" content={HERO_ALT} />
        <link rel="canonical" href="https://winzenburg.com/articles/what-does-one-decision-cost" />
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
          datePublished: "2026-12-22",
          url: "https://winzenburg.com/articles/what-does-one-decision-cost",
          image: "https://winzenburg.com/images/articles/what-does-one-decision-cost-hero.webp",
          mainEntityOfPage: { "@type": "WebPage", "@id": "https://winzenburg.com/articles/what-does-one-decision-cost" },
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
              src="/images/articles/what-does-one-decision-cost-hero.webp"
              alt={HERO_ALT}
              sizes="100vw"
              className="w-full h-auto"
            />
          </div>

          <div className="flex items-center gap-4 text-sm text-muted-foreground mb-6">
            <span>December 22, 2026</span>
            <span>•</span>
            <span>5 min read</span>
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
              Ask a finance team what AI costs the company and you&apos;ll get a list. Seats for the chat tool. A platform contract. A monthly API invoice that grew faster than anyone planned. Every line is accurate, and none of them tells you which AI work is actually paying for itself.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              That&apos;s because the unit is wrong. Seats and invoices measure what you bought. The number that decides whether an AI workflow earns its keep is smaller and more specific: what does one decision cost, and what is that decision worth?
            </p>
            <h2 className="text-3xl font-medium text-foreground mt-12 mb-6 text-balance">
              Pick the Right Unit
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              A decision is one piece of judgment the workflow makes. Classifying a support ticket. Approving an invoice line. Drafting a reply. Routing a lead to the right rep. Pulling the three clauses that matter out of a contract.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              Most AI workflows make the same kind of decision thousands of times a month, which is exactly why the per-decision view is useful. A cost that looks trivial once becomes a budget line at volume, and a small edge in value adds up the same way.
            </p>
            <h2 className="text-3xl font-medium text-foreground mt-12 mb-6 text-balance">
              What Goes Into One Decision
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              The model call is the part everyone looks at, and it&apos;s usually the smallest part. A full cost per decision has four pieces.
            </p>
            <div className="not-prose my-10 rounded-lg border border-border/50 bg-muted/40 px-6 py-6">
              <p className="mb-4 font-semibold text-foreground text-balance">The full cost of one decision</p>
              <ol className="space-y-3 text-muted-foreground leading-relaxed">
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 font-semibold text-primary tabular-nums">1.</span>
                  <span className="text-pretty"><strong className="text-foreground">The model and tools.</strong> Every call the workflow makes, including retries and the context it sends each time.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 font-semibold text-primary tabular-nums">2.</span>
                  <span className="text-pretty"><strong className="text-foreground">Human review.</strong> The minutes a person spends checking, fixing or approving the output.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 font-semibold text-primary tabular-nums">3.</span>
                  <span className="text-pretty"><strong className="text-foreground">Errors that get through.</strong> Rework, refunds, a missed deadline, an unhappy customer.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 font-semibold text-primary tabular-nums">4.</span>
                  <span className="text-pretty"><strong className="text-foreground">The system around it.</strong> Logging, monitoring and the people who keep it running, spread across every decision.</span>
                </li>
              </ol>
            </div>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              Here&apos;s an illustration with made-up but ordinary numbers. Say a triage step handles 10,000 support tickets a month, and the model costs a cent or two per ticket. If a person checks every output for 30 seconds, at a loaded cost of $60 an hour, review costs 50 cents a ticket. That&apos;s 25 to 50 times the model. Once the workflow earns lighter review and a person checks one ticket in ten, review drops to about 5 cents. Nothing about the model changed. The design did.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              It&apos;s an easy trap. Teams negotiate hard on model pricing and then put a person behind every output, forever, because nobody defined what would let them stop.
            </p>
            <h2 className="text-3xl font-medium text-foreground mt-12 mb-6 text-balance">
              What One Decision Is Worth
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              The other side of the ratio is value, and it deserves the same care. A good decision might save a few minutes of someone&apos;s time, keep a customer who was about to leave, catch an error before it reaches an invoice, or move a deal forward a day. Some of those are easy to price. Some aren&apos;t, and that&apos;s fine, as long as you write down an honest range instead of skipping the step.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              The comparison is what matters. A decision that costs 40 cents and saves three minutes of a $60-an-hour person&apos;s time is worth about $3. That pays. A decision that costs 40 cents and replaces a step nobody needed to do in the first place is worth nothing, however cheap it is. <Link href="/articles/map-the-work-before-you-automate-it" className="text-primary underline underline-offset-4 hover:text-primary/80">Map the work before you automate it</Link>, and some of those decisions disappear before they cost anything.
            </p>
            <blockquote className="not-prose my-10 border-l-4 border-primary pl-6">
              <p className="text-2xl font-semibold leading-snug text-foreground text-balance">
                Procurement sets the price of a model call. Design sets the price of a decision.
              </p>
            </blockquote>
            <h2 className="text-3xl font-medium text-foreground mt-12 mb-6 text-balance">
              Design Sets the Cost
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              Once you look at cost per decision, most of the levers turn out to be design choices, not purchasing ones.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              <strong className="text-foreground">Send each decision to the cheapest thing that can make it.</strong> Plenty of steps are simple rules, a few are a job for a small, fast model, and only some need the most capable one. Routing by difficulty often cuts the model line more than any discount.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              <strong className="text-foreground">Let the agent stop.</strong> A workflow that hands the hard or unusual case to a person, instead of guessing, avoids the most expensive line on the list: the error that gets through.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              <strong className="text-foreground">Earn lighter review.</strong> Review is often the biggest cost per decision, and it should shrink as the evidence grows. I wrote about how in <Link href="/articles/autonomy-is-earned" className="text-primary underline underline-offset-4 hover:text-primary/80">Autonomy Is Earned</Link>: move an agent from checking every output to checking a sample only when blind judging on real cases says it&apos;s ready.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              <strong className="text-foreground">Count the errors.</strong> A cheaper model that makes a few more mistakes can cost more per decision once you price the rework. You only see that if errors are on the list.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              None of these happen in a contract negotiation. They happen when someone designs the workflow.
            </p>
            <h2 className="text-3xl font-medium text-foreground mt-12 mb-6 text-balance">
              A Real Number to Anchor It
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              Running costs at scale aren&apos;t hypothetical. The founder of heyyyy, a three-person company that runs nine departments of AI agents, says it spends about $1,700 a day on compute. That&apos;s roughly $620,000 a year. Whether that&apos;s cheap or expensive depends entirely on how many decisions it buys and what each one is worth. The daily spend on its own can&apos;t tell you. (The company&apos;s widely shared $80 million run rate is the founder&apos;s own projection for December, not audited revenue, so I&apos;d leave it out of any math.)
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              Model prices keep falling, which makes this more important, not less. As the model becomes a smaller share of the cost, the gap between a well-designed workflow and a badly designed one gets wider, and it shows up in review time and errors rather than on the API invoice.
            </p>
            <h2 className="text-3xl font-medium text-foreground mt-12 mb-6 text-balance">
              Where to Start
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              Pick one AI workflow that&apos;s already running or about to be funded. Count the decisions it makes in a month. Write down the four costs per decision, with your best honest estimate where you don&apos;t have data, and the value of one good decision. Then divide.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              If the ratio is strong, protect it and scale it. If it&apos;s weak, look at review and errors before you look at the model. If nobody can fill in the value side, that&apos;s the first thing to fix. For the builder&apos;s version of this, with the specific techniques I use to keep AI costs down without slowing a team, see <Link href="/articles/ai-cost-control" className="text-primary underline underline-offset-4 hover:text-primary/80">AI Cost Control That Doesn&apos;t Break Velocity</Link>.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              My <Link href="/consulting#product-investment-review" className="text-primary underline underline-offset-4 hover:text-primary/80">Product Investment Review</Link> includes this check for every AI feature on your list: what it would cost per user or per task at scale, next to what it&apos;s meant to deliver.
            </p>
            <h3 className="text-xl font-medium text-foreground mt-12 mb-4">
              References
            </h3>
            <ol className="text-muted-foreground text-sm space-y-2 list-decimal pl-6">
              <li>TechStartups. Report on heyyyy&apos;s agent departments and compute costs, December 19, 2026. <a href="https://techstartups.com/2026/12/19/from-0-to-80-million-in-7-months-how-a-3-person-ai-entertainment-startup-reached-profitability-with-a-fleet-of-ai-agents" target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4 hover:text-primary/80">Article</a></li>
            </ol>

            <ArticleFaq
              items={[
                {
                  question: "How do you measure the cost of an AI workflow?",
                  answer:
                    "Per decision, not per seat or invoice. Add the model and tool calls, the human review time, the cost of errors that get through and a share of the system that runs it, then compare that with what one good decision is worth.",
                },
                {
                  question: "What is usually the biggest cost in an AI workflow?",
                  answer:
                    "Often it's human review, not the model. If a person checks every output, review can cost many times more than the model call. Moving to sampled review once the workflow has proven itself cuts that cost sharply.",
                },
                {
                  question: "Why does workflow design matter more as model prices fall?",
                  answer:
                    "As the model becomes a smaller share of the cost, review time, errors and routing decide whether a workflow pays. Those are set by how the workflow is designed, not by the price of the model.",
                },
              ]}
            />
          </div>

          <ArticleAuthorBio />
          <NewsletterSignup />
        </div>
      </article>
    </div>
  );
}
