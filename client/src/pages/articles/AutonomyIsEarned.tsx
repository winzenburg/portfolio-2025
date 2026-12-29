import { ArrowLeft } from "lucide-react";
import NewsletterSignup from "@/components/NewsletterSignup";
import ArticleAuthorBio from "@/components/ArticleAuthorBio";
import ArticleFaq from "@/components/ArticleFaq";
import ResponsiveNav from "@/components/ResponsiveNav";
import { Link } from "wouter";
import { Helmet } from "react-helmet-async";
import HeroImage from "@/components/HeroImage";

const ARTICLE_TITLE = "Autonomy Is Earned";

const HERO_ALT =
  "A person and a small blue robot walk up a moonlit hill on cream stepping stones, past three blue gates with red flags, toward a gold coin at the top.";

const ARTICLE_DESCRIPTION =
  "The real decision about an AI agent isn't whether to use it. It's how much it may do alone today, and what evidence moves it up to the next rung.";

export default function AutonomyIsEarned() {
  return (
    <div className="min-h-screen bg-background">
      <ResponsiveNav currentPage="articles" />

      {/* Literal strings here: generate-indexable-html.mjs reads these tags from source and can't resolve constants. */}
      <Helmet>
        <title>Autonomy Is Earned | Ryan Winzenburg</title>
        <meta name="description" content="The real decision about an AI agent isn't whether to use it. It's how much it may do alone today, and what evidence moves it up to the next rung." />
        <meta property="og:title" content="Autonomy Is Earned" />
        <meta property="og:description" content="The real decision about an AI agent isn't whether to use it. It's how much it may do alone today, and what evidence moves it up to the next rung." />
        <meta property="og:url" content="https://winzenburg.com/articles/autonomy-is-earned" />
        <meta property="og:image" content="https://winzenburg.com/images/articles/autonomy-is-earned-hero.webp" />
        <meta property="og:image:alt" content={HERO_ALT} />
        <meta property="og:type" content="article" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:image" content="https://winzenburg.com/images/articles/autonomy-is-earned-hero.webp" />
        <meta name="twitter:image:alt" content={HERO_ALT} />
        <link rel="canonical" href="https://winzenburg.com/articles/autonomy-is-earned" />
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
          url: "https://winzenburg.com/articles/autonomy-is-earned",
          image: "https://winzenburg.com/images/articles/autonomy-is-earned-hero.webp",
          mainEntityOfPage: { "@type": "WebPage", "@id": "https://winzenburg.com/articles/autonomy-is-earned" },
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
              src="/images/articles/autonomy-is-earned-hero.webp"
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
              Over the next few months, a lot of COOs will be asked to sign off on AI agents that act. Agents that send the email instead of drafting it. Agents that update the record, issue the refund, place the order. The request usually arrives as a yes or no question: can we turn this on?
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              That&apos;s the wrong shape for the decision. A yes gives the agent more trust than it has earned. A no throws away work it could already be doing well. The better question is how much the agent may do on its own today, and what evidence would move it to the next step.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              I think of that as a ladder. Every agent gets one before it gets a budget.
            </p>
            <h2 className="text-3xl font-medium text-foreground mt-12 mb-6 text-balance">
              What a Good Operator Already Does
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              The most useful thing in the heyyyy story isn&apos;t the revenue figure, which is the founder&apos;s own unaudited projection. It&apos;s how the company says it runs its agents. In an interview with Greg Isenberg on December 9, co-founder Kenshi Arasaki described nine agent departments that each started out close to manual, with a person approving most steps. The gates came off one at a time, as each agent proved itself and got corrected when it was wrong. Even now, the founders still approve anything published outside the company and any commitment that spends money.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              That&apos;s a ladder, even if nobody called it one. It&apos;s also how most of us bring on a new hire. Nobody gets the company card on their first day. They draft, someone checks, and the checking gets lighter as the work keeps coming back right.
            </p>
            <h2 className="text-3xl font-medium text-foreground mt-12 mb-6 text-balance">
              What Happens Without One
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              Now the opposite setup. From November 30 to December 3, Andon Labs gave three leading AI models five real businesses each. Every business had $1,000, a bank account, a debit card and an ad budget. The models picked their own ideas and ran them on their own for 77 hours, with a channel to ask a person for help if they wanted it. Across all 15 businesses, none made money.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              One detail stood out to me. The model that asked for human help most often, 21 times, lost the least on average. The model that never asked once lost the most. Three results prove nothing, and this was a benchmark, not a company. Still, it points at something any operator knows: an agent that knows when to stop and ask is worth more than one that&apos;s slightly smarter and never does.
            </p>
            <blockquote className="not-prose my-10 border-l-4 border-primary pl-6">
              <p className="text-2xl font-semibold leading-snug text-foreground text-balance">
                Nobody gets the company card on their first day. Agents shouldn&apos;t either.
              </p>
            </blockquote>
            <h2 className="text-3xl font-medium text-foreground mt-12 mb-6 text-balance">
              The Ladder
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              Three rungs cover most of what an agent does in a business.
            </p>
            <div className="not-prose my-10 rounded-lg border border-border/50 bg-muted/40 px-6 py-6">
              <p className="mb-4 font-semibold text-foreground text-balance">The autonomy ladder</p>
              <ol className="space-y-3 text-muted-foreground leading-relaxed">
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 font-semibold text-primary tabular-nums">1.</span>
                  <span className="text-pretty"><strong className="text-foreground">Drafts.</strong> The agent prepares the work. A person decides and does it.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 font-semibold text-primary tabular-nums">2.</span>
                  <span className="text-pretty"><strong className="text-foreground">Acts with approval.</strong> The agent does the work. A person approves before anything leaves or changes.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 font-semibold text-primary tabular-nums">3.</span>
                  <span className="text-pretty"><strong className="text-foreground">Acts alone within limits.</strong> Inside a written scope and a spending cap, the agent acts and a person reviews a sample afterward.</span>
                </li>
              </ol>
            </div>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              <strong className="text-foreground">Rung one: drafts.</strong> The agent writes the reply, fills in the form, proposes the routing. A person reads it and makes the call. This is where every agent starts, including the ones a vendor says are ready for more. To move up, the agent needs to show that on a set of real past cases, its drafts are as good as or better than what your people actually did, judged by someone who knows the work. It also needs to show that it flags the cases it shouldn&apos;t handle, instead of guessing.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              <strong className="text-foreground">Rung two: acts with approval.</strong> The agent does the work end to end, and a person approves before anything goes out or changes a record. The evidence to move up is a high approval rate that holds steady for weeks, corrections that keep falling, and no serious errors. One more check matters here: spot-check the approvers. If they approve everything in four seconds, you&apos;re not measuring the agent anymore.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              <strong className="text-foreground">Rung three: acts alone within limits.</strong> The agent acts on its own inside a written scope: these actions, this dollar cap, these customers. Anything outside the scope goes back down to rung two. A person reviews a sample afterward, every action leaves a record of what the agent did and why, and someone can switch it off in a minute.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              Two kinds of work should stay on rung two the longest: anything that spends money and anything the public will see. That&apos;s exactly where heyyyy kept its humans.
            </p>
            <h2 className="text-3xl font-medium text-foreground mt-12 mb-6 text-balance">
              What Counts as Evidence
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              The rungs only work if &quot;proved itself&quot; means something specific. When I set pass marks for an AI workflow, I use six: is it accurate, is it sourced, does it stay inside the rules, does it know when to stop, does it stay in scope, and is the output usable as is. A serious error fails the case outright, no matter how good the rest of it is. The client decides what counts as serious, and the person who approves the results locks the marks before anyone sees how the agent did.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              The judging is blind. A domain expert compares the agent&apos;s answer with a baseline on the same real case, without knowing which is which. That&apos;s slower than a demo. It&apos;s also the only way I know to get a number you can trust when you decide how much room to give an agent.
            </p>
            <h2 className="text-3xl font-medium text-foreground mt-12 mb-6 text-balance">
              Who Sets the Spending Limit
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              One of the topics on a Latent Space episode with LangChain this month was a question every operator should be asking: who sets the spending limit on an agent? My answer is the person who owns the outcome, written down before the agent runs, the same way a purchasing card has a limit and a named owner. If no one is willing to own that number, the agent isn&apos;t ready for rung three, however good the demo looked.
            </p>
            <h2 className="text-3xl font-medium text-foreground mt-12 mb-6 text-balance">
              Rungs Go Both Ways
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              An agent can also move down. When the process changes, a new product launches, a policy shifts or the data underneath looks different, the evidence that earned the rung no longer describes the work. Drop the agent a rung, let it prove itself on the new cases and move it back up. That&apos;s not a failure. It&apos;s the same thing you&apos;d do with a good employee who just changed roles.
            </p>
            <h2 className="text-3xl font-medium text-foreground mt-12 mb-6 text-balance">
              Where to Start
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              Pick one agent you&apos;re being asked to approve. Write down which rung it&apos;s on today, which rung it&apos;s being asked for and what evidence would justify the move. If the request skips a rung, or the evidence is a demo, send it back with the bar written in.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              If you&apos;re about to fund an AI workflow and want that evidence before you give it more room, <Link href="/consulting#product-validation" className="text-primary underline underline-offset-4 hover:text-primary/80">Product Validation</Link> is built for exactly this: four weeks, your expert judging real cases blind, and a scorecard you keep.
            </p>
            <h3 className="text-xl font-medium text-foreground mt-12 mb-4">
              References
            </h3>
            <ol className="text-muted-foreground text-sm space-y-2 list-decimal pl-6">
              <li>Isenberg, G. (host), with Kenshi Arasaki. Startup Ideas Podcast, December 9, 2026.</li>
              <li>TechStartups. Report on heyyyy and its agent departments, citing Kenshi Arasaki&apos;s December 9 interview with Greg Isenberg, December 19, 2026. <a href="https://techstartups.com/2026/12/19/from-0-to-80-million-in-7-months-how-a-3-person-ai-entertainment-startup-reached-profitability-with-a-fleet-of-ai-agents" target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4 hover:text-primary/80">Article</a></li>
              <li>OfficeChai. Andon Labs &quot;Make Me a Million&quot; benchmark results, December 5, 2026. <a href="https://officechai.com/ai/no-ai-model-could-turn-a-profit-on-andon-labs-make-me-a-million-bench-where-fable-5-2-gpt-6-2-astra-gemini-4-neon-ran-real-businesses/" target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4 hover:text-primary/80">Article</a></li>
              <li>Latent Space. Episode with LangChain on agents and agent governance, December 17, 2026. <a href="https://latent.space/p/langchain-agents/" target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4 hover:text-primary/80">latent.space</a></li>
            </ol>

            <ArticleFaq
              items={[
                {
                  question: "How much autonomy should an AI agent get?",
                  answer:
                    "Only as much as its evidence supports. Start every agent on drafts, move it to acting with approval once its drafts match or beat your people on real cases, and let it act alone only inside a written scope and spending cap.",
                },
                {
                  question: "What are the rungs of the autonomy ladder?",
                  answer:
                    "Drafts, where a person decides and does the work. Acts with approval, where a person approves before anything leaves or changes. Acts alone within limits, where the agent works inside a written scope and a person reviews a sample afterward.",
                },
                {
                  question: "Which agent actions should keep human approval longest?",
                  answer:
                    "Anything that spends money and anything the public will see. A wrong call there is expensive or hard to undo.",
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
