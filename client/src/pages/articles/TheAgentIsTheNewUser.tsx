import { ArrowLeft } from "lucide-react";
import NewsletterSignup from "@/components/NewsletterSignup";
import ArticleAuthorBio from "@/components/ArticleAuthorBio";
import ArticleFaq from "@/components/ArticleFaq";
import ResponsiveNav from "@/components/ResponsiveNav";
import { Link } from "wouter";
import { Helmet } from "react-helmet-async";
import HeroImage from "@/components/HeroImage";

const ARTICLE_TITLE = "The Agent Is the New User";

const HERO_ALT =
  "A blue robot carries two cardboard boxes beside a conveyor belt of cards stamped with a leaf symbol. At a wooden desk under a hanging lamp, a person stamps one of the cards, with an orange lever behind him.";

const ARTICLE_DESCRIPTION =
  "When AI agents run B2B software for people, UX has to serve both: machine-readable actions plus human previews, approvals, receipts and guardrails.";

export default function TheAgentIsTheNewUser() {
  return (
    <div className="min-h-screen bg-background">
      <ResponsiveNav currentPage="articles" />

      {/* Literal strings here: generate-indexable-html.mjs reads these tags from source and can't resolve constants. */}
      <Helmet>
        <title>The Agent Is the New User: B2B UX for People and Agents</title>
        <meta name="description" content="When AI agents run B2B software for people, UX has to serve both: machine-readable actions plus human previews, approvals, receipts and guardrails." />
        <meta property="og:title" content="The Agent Is the New User" />
        <meta property="og:description" content="When AI agents run B2B software for people, UX has to serve both: machine-readable actions plus human previews, approvals, receipts and guardrails." />
        <meta property="og:url" content="https://winzenburg.com/articles/the-agent-is-the-new-user" />
        <meta property="og:image" content="https://winzenburg.com/images/articles/the-agent-is-the-new-user-share.jpg" />
        <meta property="og:image:alt" content={HERO_ALT} />
        <meta property="og:type" content="article" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:image" content="https://winzenburg.com/images/articles/the-agent-is-the-new-user-share.jpg" />
        <meta name="twitter:image:alt" content={HERO_ALT} />
        <link rel="canonical" href="https://winzenburg.com/articles/the-agent-is-the-new-user" />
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
          datePublished: "2027-01-19",
          url: "https://winzenburg.com/articles/the-agent-is-the-new-user",
          image: "https://winzenburg.com/images/articles/the-agent-is-the-new-user-hero.webp",
          mainEntityOfPage: { "@type": "WebPage", "@id": "https://winzenburg.com/articles/the-agent-is-the-new-user" },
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
              src="/images/articles/the-agent-is-the-new-user-hero.webp"
              alt={HERO_ALT}
              sizes="100vw"
              className="w-full h-auto"
            />
          </div>

          <div className="flex items-center gap-4 text-sm text-muted-foreground mb-6">
            <span>January 19, 2027</span>
            <span>•</span>
            <span>8 min read</span>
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
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">When a customer points an AI agent at your B2B software, you have two users on the same workflow. The agent executes the steps, and the person still answers for the outcome. Good UX has to serve both from one shared action surface: explicit machine-readable states for the agent, and visible previews, approvals, receipts and guardrails for the human.</p>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">Putting AI inside your product is one design problem. A customer's own agent arriving to operate that product is a different one, and it breaks different things.</p>
            <nav aria-labelledby="contents" className="my-8 border-y border-border py-6">
            <h2 id="contents" className="text-2xl font-bold text-foreground mb-4 text-balance">Contents</h2>
            <ul className="list-disc pl-6 space-y-2 text-muted-foreground leading-relaxed">
              <li className="pl-1"><a href="#who-the-user-is-when-an-agent-runs-your-software" className="text-primary underline underline-offset-4 hover:text-primary/80">Who the user is when an agent runs your software</a></li>
              <li className="pl-1"><a href="#how-an-agent-reads-your-product-and-where-interfaces-break" className="text-primary underline underline-offset-4 hover:text-primary/80">How an agent reads your product, and where interfaces break</a></li>
              <li className="pl-1"><a href="#one-action-surface-for-people-and-agents" className="text-primary underline underline-offset-4 hover:text-primary/80">One action surface for people and agents</a></li>
              <li className="pl-1"><a href="#guardrails-that-belong-in-the-product-permissions-spend-caps-and-scope" className="text-primary underline underline-offset-4 hover:text-primary/80">Guardrails that belong in the product: permissions, spend caps and scope</a></li>
              <li className="pl-1"><a href="#what-a-product-team-should-check-first" className="text-primary underline underline-offset-4 hover:text-primary/80">What a product team should check first</a></li>
              <li className="pl-1"><a href="#faq" className="text-primary underline underline-offset-4 hover:text-primary/80">FAQ</a></li>
            </ul>
            </nav>
            <h2 id="who-the-user-is-when-an-agent-runs-your-software" className="text-3xl font-bold text-foreground mt-12 mb-6 scroll-mt-28 text-balance">Who the user is when an agent runs your software</h2>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">The user is now a pair: a software actor running tasks and a human principal who owns the result.</p>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty"><a href="https://www.youtube.com/watch?v=ITJs0RaRNEc" className="text-primary underline underline-offset-4 hover:text-primary/80" target="_blank" rel="noopener noreferrer">Cody Schneider's demo on Greg Isenberg's Startup Ideas Podcast</a> (December 28, 2026) makes this concrete. Demonstrating a custom ad-creation app, Schneider skipped clicking through the campaign UI himself. He told his coding agent to research pain points, draft ten scripts and load them into a campaign. As he put it, the agent was using the software, while the UI sat there for the human.</p>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">Enterprise B2B teams look different from a solo marketer, yet the same split is arriving in daily work. In <Link href="/articles/the-agent-layer-is-becoming-the-business-layer/" className="text-primary underline underline-offset-4 hover:text-primary/80">The Agent Layer Is Becoming the Business Layer</Link>, I wrote about how internal agents change org design and ownership. On the product side, the shift is plain: a customer delegates a recurring task to an agent, the agent calls your app, and the human steps in only to approve, verify or recover.</p>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">If your UX assumes the person who hit Submit also read the tooltip two screens back, the flow breaks. The agent never saw your onboarding tour. The human never saw the intermediate modals. Both need different signals from the same product.</p>
            <h2 id="how-an-agent-reads-your-product-and-where-interfaces-break" className="text-3xl font-bold text-foreground mt-12 mb-6 scroll-mt-28 text-balance">How an agent reads your product, and where interfaces break</h2>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">People scan layout, color and hierarchy, while an agent depends on programmatic names, explicit states and structured errors.</p>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">Many browser agents don't rely on screenshots alone. <a href="https://playwright.dev/docs/getting-started-mcp" className="text-primary underline underline-offset-4 hover:text-primary/80" target="_blank" rel="noopener noreferrer">Playwright MCP</a> operates on structured snapshots of the page's accessibility tree, reading roles, accessible names and element references instead of pixels. In June 2026, Chrome's developer team shipped an <a href="https://developer.chrome.com/blog/agent-ready-toolkit" className="text-primary underline underline-offset-4 hover:text-primary/80" target="_blank" rel="noopener noreferrer">Agentic Browsing audit in Lighthouse</a> around those same signals, checking programmatic names, layout stability and browser-native tool registration via WebMCP.</p>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">One line stays firm here. Accessibility exists for people with disabilities first. As <a href="https://www.w3.org/WAI/standards-guidelines/aria/" className="text-primary underline underline-offset-4 hover:text-primary/80" target="_blank" rel="noopener noreferrer">W3C's WAI-ARIA overview</a> explains, roles, states and properties let screen readers and keyboard navigation run dynamic web apps. Chrome's own agentic-readiness guide opens with the same point: accessibility is for humans first. Treating accessibility as an agent hack misses who it serves and tempts teams to drop it once an API exists.</p>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">Still, weak semantics hurt both users in obvious ways. In a hypothetical B2B purchasing app, a human buyer recognizes a red trash icon next to a line item. An agent reading the accessibility tree sees an unnamed button. A human spots a disabled Submit button and scans up for an empty field. An agent retries in a loop unless the disabled state and the missing field come back in plain, structured text.</p>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">Generic errors do the same damage. "Something went wrong, try again" annoys a person and stalls an agent. A useful error states what failed, whether any data changed and whether retrying is safe.</p>
            <h2 id="one-action-surface-for-people-and-agents" className="text-3xl font-bold text-foreground mt-12 mb-6 scroll-mt-28 text-balance">One action surface for people and agents</h2>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">Build one set of named actions underneath your UI, your API and your MCP server instead of maintaining two products.</p>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">When agent access is bolted on late, business rules drift apart. Validation lives only in the frontend form, so the API accepts incomplete records. Or an endpoint updates ten rows without writing to the activity feed the human checks.</p>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">I saw how clean one source of truth can be when I built the free, read-only <a href="https://www.kinetic-ui.com/mcp" className="text-primary underline underline-offset-4 hover:text-primary/80" target="_blank" rel="noopener noreferrer">Kinetic UI MCP server</a>. It exposes 39 free components, 131 light and dark tokens and 22 usage guides across six lookup tools, built from the same component source behind the docs and Figma library. When someone builds UI in Cursor, it pulls real component names, props and rules instead of guessing. Tools without MCP read the same catalog from <code className="text-primary">llms.txt</code> or <code className="text-primary">components.json</code>. One catalog serves both the human reading docs and the agent writing code.</p>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">Inside a B2B product, that shared action layer still needs four human-facing surfaces. In <Link href="/articles/interface-problem-ai-ux/" className="text-primary underline underline-offset-4 hover:text-primary/80">The Interface Problem Nobody Is Talking About</Link> and <Link href="/articles/map-the-work-before-you-automate-it/" className="text-primary underline underline-offset-4 hover:text-primary/80">Map the Work Before You Automate It</Link>, I covered how human decision points build trust. When an agent runs your software, four views carry that weight:</p>
            <ul className="list-disc pl-6 space-y-3 text-muted-foreground leading-relaxed my-6">
              <li className="pl-1">Preview. Show exact record changes, recipients or dollar amounts in plain text before a high-impact action runs.</li>
              <li className="pl-1">Approval. Let the person approve, edit a field or reject with a reason the agent can use.</li>
              <li className="pl-1">Receipt. Leave a readable summary of what changed, what stayed untouched and what triggered the call.</li>
              <li className="pl-1">Undo. Make reversal one clear step wherever an action can be rolled back.</li>
            </ul>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">I haven't seen an agent get stuck on something I built yet. I have built things with agents that ended up with bugs. That's a different problem, but it's a good reason to make every change easy to see and easy to reverse.</p>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">When those four surfaces live in the main UI, the human never has to read raw JSON logs to find out what happened on their watch.</p>
            <h2 id="guardrails-that-belong-in-the-product-permissions-spend-caps-and-scope" className="text-3xl font-bold text-foreground mt-12 mb-6 scroll-mt-28 text-balance">Guardrails that belong in the product: permissions, spend caps and scope</h2>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">Before an agent writes to production data, the customer should be able to see its limits on screen and stop it in seconds.</p>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">In <Link href="/articles/autonomy-is-earned/" className="text-primary underline underline-offset-4 hover:text-primary/80">Autonomy Is Earned</Link>, I laid out how operators decide which rung of autonomy an agent has earned. For product and UX teams, the job is turning those calls into controls a customer can set and verify inside your app:</p>
            <ol className="list-decimal pl-6 space-y-3 text-muted-foreground leading-relaxed my-6">
              <li className="pl-1">Scoped permissions. <a href="https://datatracker.ietf.org/doc/html/rfc6749" className="text-primary underline underline-offset-4 hover:text-primary/80" target="_blank" rel="noopener noreferrer">OAuth 2.0 (RFC 6749)</a> restricts access tokens to specific scopes on a user's behalf, and the <a href="https://modelcontextprotocol.io/docs/2026-07-28/tutorials/security/authorization" className="text-primary underline underline-offset-4 hover:text-primary/80" target="_blank" rel="noopener noreferrer">MCP authorization guide</a> builds on OAuth 2.1 so an MCP server can validate scoped tokens and audit who acted. Never force customers into blanket admin keys when read-only or single-object scopes work.</li>
              <li className="pl-1">Spend caps. For actions tied to billing, refunds, usage or vendor orders, enforce hard per-action and per-period ceilings on the server and show current usage against the cap in the UI.</li>
              <li className="pl-1">Written scope and sensitive handoffs. Limit which workspaces, accounts or customer tiers an agent may touch. For credentials or payment authorization, the <a href="https://modelcontextprotocol.io/specification/2026-07-28/client/elicitation" className="text-primary underline underline-offset-4 hover:text-primary/80" target="_blank" rel="noopener noreferrer">MCP elicitation specification</a> requires URL-mode handoffs so secrets stay with the human and never enter the agent's context.</li>
              <li className="pl-1">Expiry. Expire agent tokens by default, with a clear renewal prompt instead of permanent silent access.</li>
              <li className="pl-1">Dual-identity logs. Record both the human who delegated the task and the agent that ran the call, with timestamps and parameters.</li>
              <li className="pl-1">Fast stop. Put token revocation and a pause switch where an account owner can reach them in two clicks, without filing a ticket.</li>
            </ol>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">In a hypothetical enterprise billing tool, an operations lead could let an agent draft credit memos up to a fixed cap for one region for thirty days, review every draft in one queue and revoke access in seconds if policy shifts.</p>
            <h2 id="what-a-product-team-should-check-first" className="text-3xl font-bold text-foreground mt-12 mb-6 scroll-mt-28 text-balance">What a product team should check first</h2>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">Before building a separate agent mode, audit one recurring workflow against both users side by side.</p>
            <div tabIndex={0} role="region" aria-label="Workflow review table, scrolls sideways" className="not-prose overflow-x-auto my-8 rounded-lg border border-border">
            <table className="min-w-full bg-muted">
            <caption className="sr-only">What agents and people need, and the risk if each area is skipped</caption>
            <thead className="bg-muted/30"><tr>
            <th scope="col" className="px-4 py-3 text-left text-sm font-medium text-foreground uppercase tracking-wider">Area</th>
            <th scope="col" className="px-4 py-3 text-left text-sm font-medium text-foreground uppercase tracking-wider">What the agent needs</th>
            <th scope="col" className="px-4 py-3 text-left text-sm font-medium text-foreground uppercase tracking-wider">What the human needs</th>
            <th scope="col" className="px-4 py-3 text-left text-sm font-medium text-foreground uppercase tracking-wider">Risk if skipped</th>
            </tr></thead><tbody className="bg-muted divide-y divide-border">
            <tr>
            <th scope="row" className="px-4 py-4 align-top text-left text-sm font-medium text-foreground min-w-[8rem]">Actions</th>
            <td className="px-4 py-4 align-top text-sm text-foreground min-w-[11rem]">Stable tool names, clear parameters, programmatic labels</td>
            <td className="px-4 py-4 align-top text-sm text-foreground min-w-[11rem]">Plain domain labels matching team language</td>
            <td className="px-4 py-4 align-top text-sm text-foreground min-w-[11rem]">Agent guesses or clicks unnamed controls</td>
            </tr>
            <tr>
            <th scope="row" className="px-4 py-4 align-top text-left text-sm font-medium text-foreground min-w-[8rem]">States and errors</th>
            <td className="px-4 py-4 align-top text-sm text-foreground min-w-[11rem]">Explicit state fields, idempotency, structured retry errors</td>
            <td className="px-4 py-4 align-top text-sm text-foreground min-w-[11rem]">Plain status and clear failure reasons</td>
            <td className="px-4 py-4 align-top text-sm text-foreground min-w-[11rem]">Retry loops or duplicate records</td>
            </tr>
            <tr>
            <th scope="row" className="px-4 py-4 align-top text-left text-sm font-medium text-foreground min-w-[8rem]">Permissions</th>
            <td className="px-4 py-4 align-top text-sm text-foreground min-w-[11rem]">Scoped OAuth tokens, narrow workspace bounds, expiry</td>
            <td className="px-4 py-4 align-top text-sm text-foreground min-w-[11rem]">Clear summary of access before granting it</td>
            <td className="px-4 py-4 align-top text-sm text-foreground min-w-[11rem]">Over-privileged agents editing sensitive data</td>
            </tr>
            <tr>
            <th scope="row" className="px-4 py-4 align-top text-left text-sm font-medium text-foreground min-w-[8rem]">Spend</th>
            <td className="px-4 py-4 align-top text-sm text-foreground min-w-[11rem]">Server-side per-action and per-period caps, dry-run mode</td>
            <td className="px-4 py-4 align-top text-sm text-foreground min-w-[11rem]">Dollar preview and approval above threshold</td>
            <td className="px-4 py-4 align-top text-sm text-foreground min-w-[11rem]">Runaway charges or unapproved commitments</td>
            </tr>
            <tr>
            <th scope="row" className="px-4 py-4 align-top text-left text-sm font-medium text-foreground min-w-[8rem]">Recovery</th>
            <td className="px-4 py-4 align-top text-sm text-foreground min-w-[11rem]">Clean structured output after every call</td>
            <td className="px-4 py-4 align-top text-sm text-foreground min-w-[11rem]">Receipt, dual-identity log, undo and fast stop</td>
            <td className="px-4 py-4 align-top text-sm text-foreground min-w-[11rem]">Nobody can explain or reverse the change</td>
            </tr>
            </tbody></table></div>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">Pick one workflow customers repeat every week. Run it once using only a keyboard and screen reader, and once through an agent on your API, MCP server or Playwright MCP. Note where the agent stalls, where validation lives only in frontend code and where a write action lacks a receipt or stop switch. Fixing those gaps improves the product for human users too, and keeps screens from drifting into the patchwork I wrote about in <Link href="/articles/why-ai-built-products-drift/" className="text-primary underline underline-offset-4 hover:text-primary/80">Why AI-Built Products Drift, and How to Stop It</Link>.</p>
            <blockquote className="not-prose my-10 border-l-4 border-primary pl-6"><p className="text-xl md:text-2xl font-semibold leading-snug text-foreground text-balance"><strong className="text-foreground">The takeaway:</strong> Audit one core workflow this week and verify that every action an agent can run has a narrow scope, a structured error, a human-readable receipt and a fast stop or undo.</p></blockquote>
            <div id="faq" className="scroll-mt-28">
            <ArticleFaq items={[
              {
                "question": "Does designing for AI agents mean replacing our human UI?",
                "answer": "No. People still own the outcome, set limits, approve risky changes and handle exceptions. One shared action layer lets the human UI and the agent interface follow the same rules."
              },
              {
                "question": "Should we expose an API, an MCP server or rely on browser agents?",
                "answer": "Expose your highest-frequency actions through a scoped API or MCP server first, because named actions with defined inputs leave less for the agent to guess than browser clicks do. Keep the web UI semantically clean and accessible anyway, for people using assistive technology and for flows that stay in the browser."
              },
              {
                "question": "Are accessibility improvements just for AI agents now?",
                "answer": "No. Accessibility exists so people with disabilities can use your product with screen readers, keyboards and assistive tools. Some browser agents read the same accessibility tree, so weak semantics hurt both, while human access stays the standard."
              },
              {
                "question": "What is the minimum guardrail set before letting agents write data?",
                "answer": "Start with scoped permissions, a hard spend or volume cap, default token expiry, a dual-identity audit log and a fast revoke button. Keep human approval on anything that spends money or faces customers."
              }
            ]} />
            </div>
            <h2 id="next-step" className="text-3xl font-bold text-foreground mt-12 mb-6 scroll-mt-28 text-balance">Next step</h2>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">If your team is deciding how to open a B2B product to agents without creating a trust or security mess, we can work through the workflow and guardrail design together. See how I work with product leaders on the <Link href="/consulting" className="text-primary underline underline-offset-4 hover:text-primary/80">Consulting page</Link>.</p>
            <h2 id="sources" className="text-3xl font-bold text-foreground mt-12 mb-6 scroll-mt-28 text-balance">Sources</h2>
            <ul className="text-muted-foreground text-sm space-y-2 list-disc pl-6">
              <li className="pl-1"><a href="https://www.youtube.com/watch?v=ITJs0RaRNEc" className="text-primary underline underline-offset-4 hover:text-primary/80" target="_blank" rel="noopener noreferrer">Cody Schneider on Greg Isenberg's Startup Ideas Podcast, "AI Agents for Marketing FULL COURSE (2027)," December 28, 2026</a></li>
              <li className="pl-1"><a href="https://developer.chrome.com/blog/agent-ready-toolkit" className="text-primary underline underline-offset-4 hover:text-primary/80" target="_blank" rel="noopener noreferrer">Kasper Kulikowski, "A developer toolkit to make your website agent-ready," Chrome for Developers, June 22, 2026</a></li>
              <li className="pl-1"><a href="https://playwright.dev/docs/getting-started-mcp" className="text-primary underline underline-offset-4 hover:text-primary/80" target="_blank" rel="noopener noreferrer">Playwright, "Playwright MCP," updated December 2026</a></li>
              <li className="pl-1"><a href="https://www.w3.org/WAI/standards-guidelines/aria/" className="text-primary underline underline-offset-4 hover:text-primary/80" target="_blank" rel="noopener noreferrer">W3C Web Accessibility Initiative, "WAI-ARIA Overview," updated June 12, 2025</a></li>
              <li className="pl-1"><a href="https://modelcontextprotocol.io/docs/2026-07-28/tutorials/security/authorization" className="text-primary underline underline-offset-4 hover:text-primary/80" target="_blank" rel="noopener noreferrer">Model Context Protocol, "Understanding Authorization in MCP," 2026</a></li>
              <li className="pl-1"><a href="https://modelcontextprotocol.io/specification/2026-07-28/client/elicitation" className="text-primary underline underline-offset-4 hover:text-primary/80" target="_blank" rel="noopener noreferrer">Model Context Protocol, "Elicitation," 2026</a></li>
              <li className="pl-1"><a href="https://datatracker.ietf.org/doc/html/rfc6749" className="text-primary underline underline-offset-4 hover:text-primary/80" target="_blank" rel="noopener noreferrer">D. Hardt, Ed., "The OAuth 2.0 Authorization Framework," IETF RFC 6749, October 2012</a></li>
              <li className="pl-1"><a href="https://www.kinetic-ui.com/mcp" className="text-primary underline underline-offset-4 hover:text-primary/80" target="_blank" rel="noopener noreferrer">Ryan Winzenburg, "Design system MCP server," Kinetic UI</a></li>
            </ul>
          </div>

          <ArticleAuthorBio />
          <NewsletterSignup />
        </div>
      </article>
    </div>
  );
}
