import { ArrowLeft } from "lucide-react";
import NewsletterSignup from "@/components/NewsletterSignup";
import ArticleAuthorBio from "@/components/ArticleAuthorBio";
import ArticleFaq from "@/components/ArticleFaq";
import ResponsiveNav from "@/components/ResponsiveNav";
import { Link } from "wouter";
import { Helmet } from "react-helmet-async";
import HeroImage from "@/components/HeroImage";

const ARTICLE_TITLE = "Ask for the Worst Month";

const HERO_ALT =
  "On a night hill under a yellow moon, stacks of painted paper blocks form a bar chart. The tallest stack carries a red flag, two people stand reading a report, and a kneeling figure holds a lantern up to the shortest stack.";

const ARTICLE_DESCRIPTION =
  "Most AI numbers that reach a budget meeting are projections, annualized weeks or install counts. Before you fund the bet, turn each one back into what actually happened.";

export default function AskForTheWorstMonth() {
  return (
    <div className="min-h-screen bg-background">
      <ResponsiveNav currentPage="articles" />

      {/* Literal strings here: generate-indexable-html.mjs reads these tags from source and can't resolve constants. */}
      <Helmet>
        <title>Ask for the Worst Month | Ryan Winzenburg</title>
        <meta name="description" content="Most AI numbers that reach a budget meeting are projections, annualized weeks or install counts. Before you fund the bet, turn each one back into what actually happened." />
        <meta property="og:title" content="Ask for the Worst Month" />
        <meta property="og:description" content="Most AI numbers that reach a budget meeting are projections, annualized weeks or install counts. Before you fund the bet, turn each one back into what actually happened." />
        <meta property="og:url" content="https://winzenburg.com/articles/ask-for-the-worst-month" />
        <meta property="og:image" content="https://winzenburg.com/images/articles/ask-for-the-worst-month-hero.webp" />
        <meta property="og:image:alt" content={HERO_ALT} />
        <meta property="og:type" content="article" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:image" content="https://winzenburg.com/images/articles/ask-for-the-worst-month-hero.webp" />
        <meta name="twitter:image:alt" content={HERO_ALT} />
        <link rel="canonical" href="https://winzenburg.com/articles/ask-for-the-worst-month" />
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
          url: "https://winzenburg.com/articles/ask-for-the-worst-month",
          image: "https://winzenburg.com/images/articles/ask-for-the-worst-month-hero.webp",
          mainEntityOfPage: { "@type": "WebPage", "@id": "https://winzenburg.com/articles/ask-for-the-worst-month" },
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
              src="/images/articles/ask-for-the-worst-month-hero.webp"
              alt={HERO_ALT}
              sizes="100vw"
              className="w-full h-auto"
            />
          </div>

          <div className="flex items-center gap-4 text-sm text-muted-foreground mb-6">
            <span>December 22, 2026</span>
            <span>•</span>
            <span>6 min read</span>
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
              On December 4, the co-founder of a three-person company called heyyyy posted on X that it had crossed an $80 million run rate and was profitable, seven months after launch. The company runs nine departments of AI agents and, by the founder&apos;s account, spends about $1,700 a day on compute. It&apos;s a striking story, and it traveled fast. Within days it showed up in podcasts, newsletters and LinkedIn posts as a company that had &quot;reached&quot; $80 million.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              Here&apos;s what the reporting actually says. A run rate is a slice of time multiplied out to a year. The founder&apos;s own chart labels the December figure as projected, and the company hasn&apos;t released audited financials. None of that makes the story false. It makes it a founder&apos;s forecast, which is a different thing from revenue.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              I know how easily that difference disappears, because my own weekly briefing repeated &quot;reached $80M&quot; before I went back to the source. If people who build in public round a number up on the way past, vendor decks and internal pilot reports do too. And in January, a lot of those numbers land in front of the people who lock the year&apos;s AI budget.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              So this piece is about one habit. Before you fund, fix or stop an AI bet, turn every number in the case back into what actually happened. Five questions do most of the work.
            </p>
            <h2 className="text-3xl font-medium text-foreground mt-12 mb-6 text-balance">
              How AI Numbers Grow on the Way to the Slide
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              Nobody has to lie for a number to inflate. It happens through a few ordinary moves, and most of them are standard practice in growth stories.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              <strong className="text-foreground">Annualizing a short window.</strong> On a recent Latent Space episode, a founder walked through how this works in fundraising. A $3 million contract signed over two weeks, multiplied by 26 two-week periods, becomes about $78 million of &quot;ARR.&quot; Every input is real. The output describes a year that hasn&apos;t happened.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              <strong className="text-foreground">Losing the denominator.</strong> Linear publishes data on how AI agents show up in its product, and its own numbers are careful. In the week of August 3, agents created just under half of the issues in Linear&apos;s paid workspaces, and Linear says plainly that this is &quot;a picture of adoption inside our own customer base, not the market at large.&quot; By the time that figure reached podcast recaps, including my own newsletter, it had become &quot;more than half of Linear&apos;s issues.&quot; Half of whose issues, in which week, quietly dropped off.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              <strong className="text-foreground">Counting installs as use.</strong> Seats provisioned, integrations turned on and agents installed all measure what someone bought or clicked once. They don&apos;t measure whether the work changed.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              <strong className="text-foreground">Showing the best week as the trend.</strong> A peak is real. It&apos;s also the least typical point on the chart.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              Internal AI work borrows every one of these moves. &quot;Hours saved&quot; gets measured on a two-week pilot and multiplied across the company. &quot;Adoption&quot; counts licenses. &quot;Projected annual savings&quot; sits on a renewal slide next to a price that is very much not projected. No one in that meeting is trying to mislead anyone. The number simply arrives without the parts that would let you judge it.
            </p>
            <h2 className="text-3xl font-medium text-foreground mt-12 mb-6 text-balance">
              The Five Questions
            </h2>
            <div className="not-prose my-10 rounded-lg border border-border/50 bg-muted/40 px-6 py-6">
              <p className="mb-4 font-semibold text-foreground text-balance">Five questions for any AI number</p>
              <ol className="space-y-3 text-muted-foreground leading-relaxed">
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 font-semibold text-primary tabular-nums">1.</span>
                  <span className="text-pretty">Which part of this already happened?</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 font-semibold text-primary tabular-nums">2.</span>
                  <span className="text-pretty">Over what window, multiplied by what?</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 font-semibold text-primary tabular-nums">3.</span>
                  <span className="text-pretty">What&apos;s the denominator?</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 font-semibold text-primary tabular-nums">4.</span>
                  <span className="text-pretty">Installed, used or paid for?</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 font-semibold text-primary tabular-nums">5.</span>
                  <span className="text-pretty">What did the worst month look like, and what did it cost to run?</span>
                </li>
              </ol>
            </div>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              <strong className="text-foreground">1. Which part of this already happened?</strong> Split every number into observed and projected. A forecast can be a perfectly good input to a decision, as long as everyone in the room knows it&apos;s a forecast. The trouble starts when a projection gets reported in the past tense.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              <strong className="text-foreground">2. Over what window, multiplied by what?</strong> Ask for the raw count and the time it covers before you look at the annualized version. Two weeks times 26 is a guess about the next 50 weeks. So is one good month times 12.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              <strong className="text-foreground">3. What&apos;s the denominator?</strong> &quot;Half of issues&quot; in whose workspaces? &quot;Saved 40% of handling time&quot; on which tickets, and who picked them? Linear did this right by printing its own caveat. Most decks don&apos;t, so ask.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              <strong className="text-foreground">4. Installed, used or paid for?</strong> These are three different numbers, and they usually shrink in that order. For an internal tool, &quot;used&quot; should mean someone finished a real task with it this week, not that they logged in.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              <strong className="text-foreground">5. What did the worst month look like, and what did it cost to run?</strong> This is the question that changes meetings. The peak tells you what&apos;s possible. The worst month tells you what you can count on. Put the running cost next to it, because a workflow that looks great at the top line can still cost more than it saves. In heyyyy&apos;s case, the founder&apos;s own figure of about $1,700 a day in compute is the kind of number that belongs right beside the headline.
            </p>
            <h2 className="text-3xl font-medium text-foreground mt-12 mb-6 text-balance">
              Capability Is Not a Result
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              Here&apos;s a useful counterweight. From November 30 to December 3, Andon Labs ran a benchmark in which three leading AI models each ran five real businesses. Every business started with $1,000, a bank account, a debit card and an ad budget, and the models chose and ran their own ideas for 77 hours. Across all 15 businesses, not one made money. The average loss per business ranged from $89 to $256, depending on the model.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              I&apos;d be careful about reading too much into a three-day benchmark. It says nothing final about what agents can do with better design and people in the loop. What it does show is the gap between two different measurements: what a model can do in a demo, and what a business actually earned. Both are worth knowing. Only one of them belongs in a budget.
            </p>
            <blockquote className="not-prose my-10 border-l-4 border-primary pl-6">
              <p className="text-2xl font-semibold leading-snug text-foreground text-balance">
                The peak tells you what&apos;s possible. The worst month tells you what you can count on.
              </p>
            </blockquote>
            <h2 className="text-3xl font-medium text-foreground mt-12 mb-6 text-balance">
              Turn the Questions on Your Own Portfolio
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              The questions are easy to ask of a startup on a podcast. They&apos;re more useful pointed inward.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              Take every AI line item in next year&apos;s plan: the pilots, the platform renewals, the agent projects, the &quot;AI roadmap&quot; slide for the board. Next to each one, write two columns. The first is what was observed in the last 90 days, in real units: tasks completed, dollars collected, hours actually removed from someone&apos;s week. The second is what&apos;s projected. Then look at how much of each case rests on the second column.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              A bet that lives mostly in the projected column isn&apos;t wrong. It&apos;s unproven. Price it as an experiment with a decision date and a number it has to hit, not as committed savings. A bet with a strong observed column deserves more money, even if its projection is smaller and less exciting.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              I try to hold my own work to the same standard. When I say Foundpath went from idea to launch in about three months instead of a year, that&apos;s one product, measured once, and I say it that way on purpose. When I test an AI workflow for a client, I only report a success rate from cases we held back and never tuned against, because a rate measured on the examples you practiced on is a projection too.
            </p>
            <h2 className="text-3xl font-medium text-foreground mt-12 mb-6 text-balance">
              What Actually Wins
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              The companies that do well with AI in 2027 won&apos;t be the ones with the biggest projected numbers. They&apos;ll be the ones that know which of their numbers already happened, and spend accordingly. Ask for the worst month. It&apos;s often the most useful number in the room.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              If you want a second set of eyes on your AI bets before Q1 budgets lock, that&apos;s what my <Link href="/consulting#product-investment-review" className="text-primary underline underline-offset-4 hover:text-primary/80">Product Investment Review</Link> is for. In five business days, I rank your competing priorities by the growth or savings each one is meant to deliver, with the evidence behind each ranking and a run-cost check on any AI feature.
            </p>
            <h3 className="text-xl font-medium text-foreground mt-12 mb-4">
              References
            </h3>
            <ol className="text-muted-foreground text-sm space-y-2 list-decimal pl-6">
              <li>TechStartups. Report on heyyyy&apos;s founder-reported run rate, December 19, 2026. <a href="https://techstartups.com/2026/12/19/from-0-to-80-million-in-7-months-how-a-3-person-ai-entertainment-startup-reached-profitability-with-a-fleet-of-ai-agents" target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4 hover:text-primary/80">Article</a></li>
              <li>StartupHub.ai. Summary of a Latent Space interview on how startup metrics get inflated, December 13, 2026. <a href="https://www.startuphub.ai/ai-news/startup-news/2026/silicon-valley-s-metrics-are-a-reward-hack" target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4 hover:text-primary/80">Article</a></li>
              <li>Linear. &quot;Linear Data.&quot; Agent-created issues, week of August 3, 2026, paid workspaces. <a href="https://linear.app/data" target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4 hover:text-primary/80">linear.app/data</a></li>
              <li>OfficeChai. Andon Labs &quot;Make Me a Million&quot; benchmark results, December 5, 2026. <a href="https://officechai.com/ai/no-ai-model-could-turn-a-profit-on-andon-labs-make-me-a-million-bench-where-fable-5-2-gpt-6-2-astra-gemini-4-neon-ran-real-businesses/" target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4 hover:text-primary/80">Article</a></li>
            </ol>

            <ArticleFaq
              items={[
                {
                  question: "What is an annualized run rate?",
                  answer:
                    "A run rate takes revenue from a short window, such as a week or a month, and multiplies it out to a full year. It's a forecast, not revenue already earned, and it can swing widely depending on which window was picked.",
                },
                {
                  question: "What should a CFO ask before funding an AI project?",
                  answer:
                    "Which part of the number already happened, what window it covers and what it was multiplied by, what the denominator is, whether it counts installs, use or payment, and what the worst month looked like next to the cost to run it.",
                },
                {
                  question: "How should you treat an AI bet that rests mostly on projections?",
                  answer:
                    "As an experiment with a decision date and a number it has to hit, not as committed savings. Put more money behind bets with a strong record of observed results, even if their projections are smaller.",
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
