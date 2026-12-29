import { ArrowLeft } from "lucide-react";
import NewsletterSignup from "@/components/NewsletterSignup";
import ArticleAuthorBio from "@/components/ArticleAuthorBio";
import ArticleFaq from "@/components/ArticleFaq";
import ResponsiveNav from "@/components/ResponsiveNav";
import { Link } from "wouter";
import { Helmet } from "react-helmet-async";
import HeroImage from "@/components/HeroImage";

const ARTICLE_TITLE = "Why AI-Built Products Drift, and How to Stop It";

const HERO_ALT =
  "A figure on a hill holds a flag with an orange circle and two blue stripes. Below, small robots paint a row of five houses, each copying the house before it. The first house matches the flag. By the fifth, the circle has become a blue triangle and the stripes have turned green and slanted.";

const ARTICLE_DESCRIPTION =
  "AI tools build screens fast, and they often redraw parts your product already has. What the evidence shows, why it happens, and four fixes a technology leader can start this month.";

export default function WhyAiBuiltProductsDrift() {
  return (
    <div className="min-h-screen bg-background">
      <ResponsiveNav currentPage="articles" />

      {/* Literal strings here: generate-indexable-html.mjs reads these tags from source and can't resolve constants. */}
      <Helmet>
        <title>Why AI-Built Products Drift, and How to Stop It | Ryan Winzenburg</title>
        <meta name="description" content="AI tools build screens fast, and they often redraw parts your product already has. What the evidence shows, why it happens, and four fixes a technology leader can start this month." />
        <meta property="og:title" content="Why AI-Built Products Drift, and How to Stop It" />
        <meta property="og:description" content="AI tools build screens fast, and they often redraw parts your product already has. What the evidence shows, why it happens, and four fixes a technology leader can start this month." />
        <meta property="og:url" content="https://winzenburg.com/articles/why-ai-built-products-drift" />
        <meta property="og:image" content="https://winzenburg.com/images/articles/why-ai-built-products-drift-share.jpg" />
        <meta property="og:image:alt" content={HERO_ALT} />
        <meta property="og:type" content="article" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:image" content="https://winzenburg.com/images/articles/why-ai-built-products-drift-share.jpg" />
        <meta name="twitter:image:alt" content={HERO_ALT} />
        <link rel="canonical" href="https://winzenburg.com/articles/why-ai-built-products-drift" />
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
          datePublished: "2026-12-28",
          url: "https://winzenburg.com/articles/why-ai-built-products-drift",
          image: "https://winzenburg.com/images/articles/why-ai-built-products-drift-hero.webp",
          mainEntityOfPage: { "@type": "WebPage", "@id": "https://winzenburg.com/articles/why-ai-built-products-drift" },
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
              src="/images/articles/why-ai-built-products-drift-hero.webp"
              alt={HERO_ALT}
              sizes="100vw"
              className="w-full h-auto"
            />
          </div>

          <div className="flex items-center gap-4 text-sm text-muted-foreground mb-6">
            <span>December 28, 2026</span>
            <span>•</span>
            <span>7 min read</span>
          </div>

          <div className="mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 leading-tight text-balance">
              {ARTICLE_TITLE}
            </h1>

            <p className="text-xl text-muted-foreground leading-relaxed text-pretty">
              {ARTICLE_DESCRIPTION}
            </p>
          </div>

          <div className="prose prose-lg max-w-none [&_p]:mb-6 [&_p:last-child]:mb-0 [&_blockquote]:my-8 [&_blockquote:last-child]:mb-0">

            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              Last fall, a benchmark gave fourteen AI models the same small job: build a table in Trigger.dev, an open-source product for developers. One cell needed a little tag that says &quot;Test.&quot; The product already has a part for that. It&apos;s called Badge, and it was sitting right there in the code.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              Thirteen of the fourteen models <a href="https://21st.dev/benchmarks/design-system" target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4 hover:text-primary/80">drew their own</a>.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              One homemade tag won&apos;t hurt anyone, and I&apos;d guess most reviewers would let it through. Now picture a few hundred decisions like it, made quickly, by different people using different AI tools, across a year of releases. Nobody chose to build a product that looks and behaves five slightly different ways. You got there one reasonable change at a time.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              That&apos;s drift. If your teams build with AI, it&apos;s worth understanding before you pay to clean it up.
            </p>
            <h2 className="text-3xl font-bold text-foreground mt-12 mb-6 text-balance">
              What Drift Costs
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              Drift rarely has its own line in a budget. It shows up inside other ones.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              A brand update that should be one change becomes a hunt through every screen. An accessibility fix lands in the shared button and never reaches the ones somebody built by hand. Reviewers spend their time asking whether a new dropdown is supposed to look like that. Customers learn how a filter works on one page, then learn it again on the next.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              The parts look close enough that nobody flags them, and that&apos;s what makes them expensive. They have to be found before they can be fixed.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              I saw this up close on a project I recently worked on, a website built largely with AI tools. Its code held 178 one-off color styles and 21 different type sizes. When the design moved from dark to light, the change missed more than 70 places across 19 pages. Each one still had pale text made for a dark background, now sitting on a light one.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              Nobody sat down and chose 178 color styles. They added up, and when the design changed, there was no one place to change them.
            </p>
            <h2 className="text-3xl font-bold text-foreground mt-12 mb-6 text-balance">
              What the Evidence Says So Far
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              I&apos;d be careful with anyone who tells you AI is wrecking every product. The evidence is real, and it&apos;s early. Most of it comes from companies with something to sell, and I haven&apos;t seen a large independent study of drift in AI-built screens. Here&apos;s what I&apos;d stand behind today.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              <strong className="text-foreground">AI reuses more than it redraws, and it still redraws.</strong> That fourteen-model test comes from <a href="https://21st.dev/benchmarks/design-system" target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4 hover:text-primary/80">21st</a>, a company with its own component marketplace. It covered 20 tasks across six open-source products. The authors counted the parts human developers had used for the same work. The models picked the same part 61% of the time and another part from the product&apos;s own system 15% of the time. They hand-built 7%. The authors say every model still hand-builds some of what the product already has, mostly buttons and badges.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              <strong className="text-foreground">The product matters, not only the model.</strong> The best model in that test scored 85 out of 100 for reuse, and the lowest reported score was 67. The products spread even wider, from 87 down to 63. Each product had only three or four tasks, so treat that as a hint. It&apos;s a useful one, though. Buying a better model may not fix this if your codebase is hard to read.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              <strong className="text-foreground">It happens slowly.</strong> In early December, a design engineer <a href="https://hackernoon.com/what-100-merged-changes-reveal-about-design-system-drift" target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4 hover:text-primary/80">replayed the last 100 merged changes</a> in a popular open-source product and checked every finding by hand. Four changes added a hand-built part where one already existed. Nine typed in a raw color, size or layer value that the system already had a name for. Those changes weren&apos;t labeled as AI-written, and the author builds a tool in this space. I still find the number believable, because it explains why nobody notices. Most changes are fine. The rest pile up.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              <strong className="text-foreground">Copying is up across software in general.</strong> <a href="https://gitclear.com/the_ai_code_quality_maintainability_gap" target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4 hover:text-primary/80">GitClear</a>, which sells code analytics, looked at 623 million code changes from 2023 to 2026. Duplicated blocks rose 81%. The share of changed lines that came from tidying up existing code fell from 21% in 2022 to 3.8% in 2026. That lines up with the rise of AI coding tools. It doesn&apos;t prove they caused it.
            </p>
            <h2 className="text-3xl font-bold text-foreground mt-12 mb-6 text-balance">
              Why AI Does This
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              An AI tool builds from what it can see. If the approved button is buried in a package it never opened, the approved button doesn&apos;t exist.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              BILL, the financial software company, <a href="https://www.bill.com/engineering/how-we-made-our-design-system-bilingual" target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4 hover:text-primary/80">described this well</a> last August. Its engineers gave an AI agent the same jobs with and without access to their design system. Without it, the agent went digging through built files to guess how the parts worked. Asked for a radio tile group, it produced ordinary radio buttons. It typed in raw color codes instead of using the named brand colors.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              That&apos;s a new hire on day one with no onboarding and a deadline. People in a hurry do the same thing. AI just does it at a much higher volume, and it never remembers what you told it last week unless you wrote it down somewhere it looks.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              Then the problem feeds itself. A homemade button that ships is now part of the codebase. The next tool, or the next engineer, opens that file, sees the button and copies it.
            </p>
            <blockquote className="not-prose my-10 border-l-4 border-primary pl-6">
              <p className="text-2xl font-semibold leading-snug text-foreground text-balance">
                Each copy is made from the last copy. Nobody is looking at the original anymore.
              </p>
            </blockquote>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              Google&apos;s DORA research team put the bigger pattern <a href="https://cloud.google.com/blog/products/ai-machine-learning/announcing-the-2025-dora-report" target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4 hover:text-primary/80">in one line</a>: &quot;AI doesn&apos;t fix a team; it amplifies what&apos;s already there.&quot; A clear, findable set of parts gets amplified. So does a messy one.
            </p>
            <h2 className="text-3xl font-bold text-foreground mt-12 mb-6 text-balance">
              Four Fixes, in Order
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              You don&apos;t need a new platform to start. You need the right answer to be easy to find, and the wrong one to be hard to ship.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              <strong className="text-foreground">1. Put the answers where the tools look.</strong> Most design systems were documented for people browsing a website. AI tools need the same knowledge in the code, in a structured form: what each part is called, when to use it, what options it takes. Sanity, a content software company, <a href="https://www.sanity.io/engineering/design-system-evals" target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4 hover:text-primary/80">tested this on its own system</a>. With the new format, one mid-range model went from producing a working build 20% of the time to 90%, over 30 tries each way. One-off styling dropped from 22 instances per build to about 2. BILL saw a different payoff. Giving the agent access cut the text it had to read by 45% across four tasks. Those are two companies grading their own work, but both results point the same way.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              <strong className="text-foreground">2. Write rules that say when, not only what.</strong> &quot;We have a Badge&quot; doesn&apos;t help much. &quot;Use Badge for any status or label, and never draw your own&quot; does. Start with the ten parts your teams use most, and write one or two plain sentences for each. If a new engineer couldn&apos;t follow the rule, an AI tool won&apos;t either.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              <strong className="text-foreground">3. Check every change before it ships.</strong> People get tired of flagging the same thing, and a shared rule set won&apos;t catch everything. Add an automatic check that looks only at new code and asks two questions: did this change type in a color or size that already has a name, and did it rebuild a part that already exists? Start with warnings so nobody&apos;s release gets stuck. Make it a hard stop once the false alarms are gone. When Sanity added checks and ready-made pieces, its strongest model went from needing about one fix per build to needing two in every five.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              <strong className="text-foreground">4. Give every exception an owner.</strong> Sometimes the homemade part is right, because the system really is missing something. A person has to make that call. Decide who it is and give them three choices: swap in the existing part, add the new one to the system, or allow it once and write down why. Without that step, teams go around the check. I wrote about what happens when nobody owns those calls in <Link href="/articles/design-systems-fail" className="text-primary underline underline-offset-4 hover:text-primary/80">Why Most Design Systems Fail</Link>.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              The order matters. A check with no findable answers only tells people they&apos;re wrong. Good answers with no check work until the first busy week.
            </p>
            <h2 className="text-3xl font-bold text-foreground mt-12 mb-6 text-balance">
              Find Out Where You Stand This Week
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              You can measure this without buying anything. Borrow the method from that December replay. Ask one engineer to pull the last 100 changes your team merged that touched the interface, and count two things: how many built a part you already had, and how many typed in a value you already had a name for.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              Write both numbers down. Then count again next quarter, after you&apos;ve made the first two fixes. If the numbers fall, keep going. If they don&apos;t, you&apos;ve learned that cheaply.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              While you&apos;re waiting on the count, ask your team these three questions.
            </p>
            <div className="not-prose my-10 rounded-lg border border-border/50 bg-muted/40 px-6 py-6">
              <p className="mb-4 font-semibold text-foreground text-balance">Three questions for your next engineering review</p>
              <ol className="space-y-3 text-muted-foreground leading-relaxed">
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 font-semibold text-primary tabular-nums">1.</span>
                  <span className="text-pretty">If we changed our main brand color tomorrow, how many places would someone have to edit?</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 font-semibold text-primary tabular-nums">2.</span>
                  <span className="text-pretty">When an AI tool needs a button, where does it look first?</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 font-semibold text-primary tabular-nums">3.</span>
                  <span className="text-pretty">What stops a hand-built copy from shipping?</span>
                </li>
              </ol>
            </div>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              If the answers are &quot;one,&quot; &quot;our system&quot; and &quot;a check,&quot; you&apos;re in good shape. If you get a long pause, that&apos;s where to start.
            </p>
            <h2 className="text-3xl font-bold text-foreground mt-12 mb-6 text-balance">
              Speed Is Worth Keeping
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              None of this is a reason to slow your teams down. AI lets small teams build far more than they could a few years ago, and I build my own products that way. The companies that get the most from it will be the ones whose hundredth screen still looks like it belongs with the first.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              That takes a set of parts people trust, rules a machine can read, and somebody who cares about the difference.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              If you&apos;d like help putting that in place, this is the work I do with <a href="https://kinetic-ui.com/work-with-ryan" target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4 hover:text-primary/80">Kinetic UI</a>. It starts with one week on your own product, and you keep what we find either way.
            </p>
            <h3 className="text-xl font-bold text-foreground mt-12 mb-4">
              References
            </h3>
            <ol className="text-muted-foreground text-sm space-y-2 list-decimal pl-6">
              <li>Bunas, S. &quot;Design System Bench.&quot; 21st, November 16, 2026. <a href="https://21st.dev/benchmarks/design-system" target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4 hover:text-primary/80">Benchmark</a></li>
              <li>sammii. &quot;What 100 Merged Changes Reveal About Design System Drift.&quot; HackerNoon, December 3, 2026. <a href="https://hackernoon.com/what-100-merged-changes-reveal-about-design-system-drift" target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4 hover:text-primary/80">Article</a></li>
              <li>GitClear. &quot;The Maintainability Gap: AI Code Quality in 2026.&quot; <a href="https://gitclear.com/the_ai_code_quality_maintainability_gap" target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4 hover:text-primary/80">Report</a></li>
              <li>Cai, D. &quot;How We Made Our Design System Bilingual.&quot; BILL Engineering, August 17, 2026. <a href="https://www.bill.com/engineering/how-we-made-our-design-system-bilingual" target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4 hover:text-primary/80">Article</a></li>
              <li>Onori, PJ. &quot;How Well Do Agents Use Your Design System?&quot; Sanity, August 26, 2026. <a href="https://www.sanity.io/engineering/design-system-evals" target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4 hover:text-primary/80">Article</a></li>
              <li>Google Cloud. &quot;Announcing the 2025 DORA Report.&quot; September 23, 2025. <a href="https://cloud.google.com/blog/products/ai-machine-learning/announcing-the-2025-dora-report" target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4 hover:text-primary/80">Article</a></li>
            </ol>

            <ArticleFaq
              items={[
                {
                  question: "What is design system drift?",
                  answer:
                    "It's what happens when a product slowly fills up with parts that look almost like the approved ones but aren't. Each one is small. Together they make the product inconsistent and every later change slower and more expensive.",
                },
                {
                  question: "Do AI coding tools cause design drift?",
                  answer:
                    "They can add to it. In one 2026 benchmark, AI models reused a product's own parts about three quarters of the time and hand-built 7% of them. People cause drift too. AI does it faster when the approved parts are hard to find.",
                },
                {
                  question: "How do you keep AI-built screens consistent?",
                  answer:
                    "Put your approved parts and rules where AI tools can read them, write rules that say when to use each part, check new code automatically before it ships, and give one person the final call on exceptions.",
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
